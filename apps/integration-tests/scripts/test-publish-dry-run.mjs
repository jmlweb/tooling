#!/usr/bin/env node

import chalk from 'chalk';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  evaluateExpression,
  git,
  readJob,
  workflowPath,
} from './test-publish-workflow.mjs';

const changesetBin = fileURLToPath(
  new URL('../../../node_modules/@changesets/cli/bin.js', import.meta.url),
);

const log = {
  success: (msg) => console.log(chalk.green('✓'), msg),
  section: (msg) => console.log(chalk.bold.cyan(`\n${msg}\n`)),
};

const PUBLISHED_VERSIONS = [
  '@fixture/changed@1.0.0',
  '@fixture/unchanged@1.0.0',
];

// Real changesets, but nothing reaches the npm registry
const PNPM_STUB = `#!/usr/bin/env bash
case "$1" in
  changeset) exec "${process.execPath}" "${changesetBin}" "\${@:2}" ;;
  pack) touch "$3/package.tgz" ;;
  publish) echo "pnpm $* $(jq -r '.name + "@" + .version' package.json)" >> "$COMMAND_LOG" ;;
esac
`;
const NPM_STUB = `#!/usr/bin/env bash
case "$1" in
  view) [[ " ${PUBLISHED_VERSIONS.join(' ')} " == *" $2 "* ]] ;;
  publish) echo "npm publish $(jq -r '.name + "@" + .version' package.json)" >> "$COMMAND_LOG" ;;
esac
`;

const writeFiles = (root, files) => {
  for (const [path, content] of Object.entries(files)) {
    const file = join(root, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(
      file,
      typeof content === 'string' ? content : JSON.stringify(content, null, 2),
    );
  }
};

const createOrigin = (workDir) => {
  const seed = join(workDir, 'seed');
  git(workDir, 'init', '-q', '-b', 'main', seed);
  writeFiles(seed, {
    'package.json': { name: 'fixture', private: true, version: '0.0.0' },
    'pnpm-workspace.yaml': "packages:\n  - 'packages/*'\n",
    'pnpm-lock.yaml': "lockfileVersion: '9.0'\n",
    'packages/changed/package.json': {
      name: '@fixture/changed',
      version: '1.0.0',
    },
    'packages/unchanged/package.json': {
      name: '@fixture/unchanged',
      version: '1.0.0',
    },
    '.changeset/config.json': {
      changelog: '@changesets/cli/changelog',
      access: 'public',
      baseBranch: 'main',
    },
    '.changeset/pending.md': "---\n'@fixture/changed': minor\n---\n\nChange.\n",
  });
  git(seed, 'add', '.');
  git(seed, '-c', 'commit.gpgsign=false', 'commit', '-qm', 'initial');
  git(workDir, 'clone', '-q', '--bare', seed, 'origin.git');
  return join(workDir, 'origin.git');
};

const readSteps = (job) =>
  job
    .split(/^ {6}- /m)
    .slice(1)
    .map((step) => {
      const field = (name) =>
        step.match(new RegExp(`^(?: {8})?${name}: ([^|].*)$`, 'm'))?.[1];
      const mapping = (name) => {
        const block =
          step.match(
            new RegExp(`^ {8}${name}:\\n((?: {10}.*\\n)+)`, 'm'),
          )?.[1] ?? '';
        return Object.fromEntries(
          [...block.matchAll(/^ {10}([\w-]+): (.*)$/gm)].map(
            ([, key, value]) => [key, value],
          ),
        );
      };
      const script = step.match(/^ {8}run: \|\n((?: {10}.*\n|\n)+)/m)?.[1];
      return {
        name: field('name'),
        id: field('id'),
        condition: field('if'),
        uses: field('uses'),
        with: mapping('with'),
        env: mapping('env'),
        run: script?.replaceAll(/^ {10}/gm, '') ?? field('run'),
      };
    });

const parseOutputs = (file) =>
  Object.fromEntries(
    readFileSync(file, 'utf-8')
      .split('\n')
      .filter(Boolean)
      .map((line) => {
        const separator = line.indexOf('=');
        return [line.slice(0, separator), line.slice(separator + 1)];
      }),
  );

const interpolate = (text, context) =>
  text.replaceAll(/\$\{\{ (.+?) \}\}/g, (_, expression) =>
    String(evaluateExpression(expression, context) ?? ''),
  );

const createRunner = ({ workDir, origin, inputs }) => {
  const workflow = readFileSync(workflowPath, 'utf-8');
  const binDir = join(workDir, 'bin');
  const artifactsDir = join(workDir, 'artifacts');
  const commandLog = join(workDir, 'commands.log');
  writeFiles(workDir, { 'commands.log': '' });
  mkdirSync(binDir);
  mkdirSync(artifactsDir);
  writeFileSync(join(binDir, 'pnpm'), PNPM_STUB, { mode: 0o755 });
  writeFileSync(join(binDir, 'npm'), NPM_STUB, { mode: 0o755 });

  const runAction = (step, options, checkout) => {
    if (step.uses.startsWith('actions/checkout@')) {
      git(workDir, 'clone', '-q', origin, checkout);
      if (options.ref) git(checkout, 'checkout', '-q', options.ref);
    } else if (step.uses.startsWith('actions/upload-artifact@')) {
      const target = join(artifactsDir, options.name, basename(options.path));
      cpSync(options.path, target);
    } else if (step.uses.startsWith('actions/download-artifact@')) {
      cpSync(join(artifactsDir, options.name), options.path, {
        recursive: true,
      });
    } else {
      assert.ok(step.uses.startsWith('./'), `Unknown action: ${step.uses}`);
    }
  };

  // Every job gets its own checkout and temp directory, as on GitHub
  const runJob = (jobName, extraContext = {}) => {
    const job = readJob(workflow, jobName);
    const jobDir = mkdtempSync(join(workDir, `${jobName}-`));
    const checkout = join(jobDir, 'checkout');
    const runnerTemp = join(jobDir, 'temp');
    const outputFile = join(jobDir, 'output');
    mkdirSync(runnerTemp);

    const context = {
      inputs,
      secrets: {},
      vars: {},
      runner: { temp: runnerTemp },
      steps: {},
      ...extraContext,
    };
    const resolve = (mapping) =>
      Object.fromEntries(
        Object.entries(mapping).map(([key, value]) => [
          key,
          interpolate(value, context),
        ]),
      );

    for (const step of readSteps(job)) {
      if (step.condition && !evaluateExpression(step.condition, context)) {
        continue;
      }
      if (step.uses) {
        runAction(step, resolve(step.with), checkout);
        continue;
      }
      writeFileSync(outputFile, '');
      const { status, stdout, stderr } = spawnSync(
        'bash',
        ['-e', '-c', interpolate(step.run, context)],
        {
          cwd: checkout,
          encoding: 'utf-8',
          env: {
            PATH: `${binDir}:${process.env.PATH}`,
            HOME: workDir,
            GIT_CONFIG_NOSYSTEM: '1',
            GITHUB_OUTPUT: outputFile,
            RUNNER_TEMP: runnerTemp,
            COMMAND_LOG: commandLog,
            ...resolve(step.env),
          },
        },
      );
      assert.equal(status, 0, `${jobName} / ${step.name}:\n${stdout}${stderr}`);
      if (step.id)
        context.steps[step.id] = { outputs: parseOutputs(outputFile) };
    }

    const outputs = job.match(/^ {4}outputs:\n((?: {6}.*\n)+)/m)?.[1] ?? '';
    return {
      outputs: Object.fromEntries(
        [...outputs.matchAll(/^ {6}([\w-]+): (.*)$/gm)].map(
          ([, key, value]) => [key, interpolate(value, context)],
        ),
      ),
    };
  };

  return {
    runJob,
    readCommands: () =>
      readFileSync(commandLog, 'utf-8').split('\n').filter(Boolean),
  };
};

const simulateRelease = (inputs, assertRelease) => {
  const workDir = mkdtempSync(join(tmpdir(), 'jmlweb-publish-dry-run-'));
  try {
    const origin = createOrigin(workDir);
    const listRefs = () =>
      git(origin, 'for-each-ref', '--format=%(refname) %(objectname)');
    const refsBefore = listRefs();
    const { runJob, readCommands } = createRunner({ workDir, origin, inputs });

    const version = runJob('version');
    const detectChanges = runJob('detect-changes', { needs: { version } });
    const packages = JSON.parse(detectChanges.outputs.packages);
    for (const packageDir of packages) {
      runJob('publish', {
        needs: { version, 'detect-changes': detectChanges },
        matrix: { package: packageDir },
      });
    }

    assertRelease({
      origin,
      packages,
      commands: readCommands(),
      refsBefore,
      refsAfter: listRefs(),
    });
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }
};

const assertRealRelease = ({ origin, packages, commands }) => {
  assert.deepEqual(packages, ['packages/changed']);
  assert.deepEqual(commands, ['npm publish @fixture/changed@1.1.0']);
  assert.equal(
    git(origin, 'log', '-1', '--format=%s', 'main'),
    'chore: version packages [skip ci]',
  );
  assert.equal(git(origin, 'rev-list', '--count', 'main'), '2');
  assert.equal(
    JSON.parse(git(origin, 'show', 'main:packages/changed/package.json'))
      .version,
    '1.1.0',
  );
  assert.equal(git(origin, 'tag'), '@fixture/changed@1.1.0');
  assert.equal(
    git(origin, 'rev-parse', '@fixture/changed@1.1.0^{commit}'),
    git(origin, 'rev-parse', 'main'),
  );
};

export const testPublishDryRun = () => {
  log.section('Testing Publish Workflow Dry Run');
  assert.ok(existsSync(changesetBin), 'Changesets is not installed');

  simulateRelease({ 'dry-run': true }, (release) => {
    assert.equal(release.refsAfter, release.refsBefore);
    log.success('dry run: pushes no commit and no tag');

    assert.deepEqual(release.packages, ['packages/changed']);
    assert.deepEqual(release.commands, [
      'pnpm publish --access public --dry-run --no-git-checks @fixture/changed@1.1.0',
    ]);
    log.success('dry run: simulates publishing the bumped version');
  });

  simulateRelease({ 'dry-run': false }, assertRealRelease);
  log.success('manual run: versions, pushes, publishes and tags');

  // A workflow_run event has no inputs
  simulateRelease({}, assertRealRelease);
  log.success('run after CI: versions, pushes, publishes and tags');
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  testPublishDryRun();
}
