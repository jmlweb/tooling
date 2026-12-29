#!/usr/bin/env node

import chalk from 'chalk';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { runInNewContext } from 'node:vm';

export const workflowPath = fileURLToPath(
  new URL('../../../.github/workflows/publish.yml', import.meta.url),
);

const log = {
  success: (msg) => console.log(chalk.green('✓'), msg),
  section: (msg) => console.log(chalk.bold.cyan(`\n${msg}\n`)),
};

export const readJob = (workflow, jobName) => {
  const [, job] = workflow.split(new RegExp(`^  ${jobName}:\\n`, 'm'));
  assert.ok(job, `publish.yml has no "${jobName}" job`);
  return job.split(/^ {2}\S/m)[0];
};

const readJobCondition = (job) => {
  const condition = job.match(/^ {4}if: (?:\$\{\{ )?(.+?)(?: \}\})?$/m)?.[1];
  assert.ok(condition, 'The job has no single-line "if" condition');
  return condition;
};

const readStepScript = (job, stepId) => {
  const step = job
    .split(/^ {6}- /m)
    .find((candidate) => candidate.includes(`id: ${stepId}\n`));
  const script = step?.match(/^ {8}run: \|\n((?: {10}.*\n|\n)+)/m)?.[1];
  assert.ok(script, `The job has no "${stepId}" step with a run script`);
  return script.replaceAll(/^ {10}/gm, '');
};

// GitHub resolves missing properties to null, so property access on the absent
// workflow_run payload of a manual run must not throw. Names may have hyphens
export const evaluateExpression = (expression, context) =>
  runInNewContext(
    expression.replaceAll(/(?<=[\w-])\.([a-z][\w-]*)/g, '?.["$1"]'),
    context,
  );

const evaluateCondition = (condition, context) =>
  Boolean(evaluateExpression(condition, context));

export const git = (cwd, ...args) =>
  execFileSync(
    'git',
    ['-c', 'user.name=test', '-c', 'user.email=test@example.com', ...args],
    { cwd, encoding: 'utf-8' },
  ).trim();

const commitToMain = (repository, message) => {
  git(
    repository,
    '-c',
    'commit.gpgsign=false',
    'commit',
    '--allow-empty',
    '-qm',
    message,
  );
  return git(repository, 'rev-parse', 'HEAD');
};

const runGateScript = (script, workDir, env) => {
  const outputFile = join(workDir, 'github-output');
  writeFileSync(outputFile, '');
  // GitHub runs a step without an explicit shell as `bash -e`
  const { status } = spawnSync('bash', ['-e', '-c', script], {
    env: {
      PATH: process.env.PATH,
      GITHUB_OUTPUT: outputFile,
      GITHUB_SERVER_URL: pathToFileURL(workDir).href,
      ...env,
    },
  });
  return { status, output: readFileSync(outputFile, 'utf-8').trim() };
};

const testTriggerCondition = (gateJob) => {
  const condition = readJobCondition(gateJob);
  const workflowRun = (event, conclusion) => ({
    event_name: 'workflow_run',
    event: { workflow_run: { event, conclusion } },
  });

  const cases = [
    {
      name: 'successful push CI run',
      github: workflowRun('push', 'success'),
      expected: true,
    },
    {
      name: 'failed push CI run',
      github: workflowRun('push', 'failure'),
      expected: false,
    },
    {
      name: 'cancelled push CI run',
      github: workflowRun('push', 'cancelled'),
      expected: false,
    },
    {
      name: 'successful pull_request CI run',
      github: workflowRun('pull_request', 'success'),
      expected: false,
    },
    {
      name: 'manual run',
      github: { event_name: 'workflow_dispatch', event: {} },
      expected: true,
    },
  ];
  for (const { name, github, expected } of cases) {
    assert.equal(evaluateCondition(condition, { github }), expected, name);
    log.success(`${name}: ${expected ? 'runs' : 'skipped'}`);
  }
};

const testVersionWaitsForGate = (versionJob) => {
  assert.match(versionJob, /^ {4}needs: gate$/m);
  const condition = readJobCondition(versionJob);
  const versionRuns = (release) =>
    evaluateCondition(condition, { needs: { gate: { outputs: { release } } } });

  assert.equal(versionRuns('true'), true);
  assert.equal(versionRuns('false'), false);
  assert.equal(versionRuns(''), false);
  log.success('version job runs only when the gate allows the release');
};

const testMainHeadCheck = (gateJob) => {
  assert.match(
    gateJob,
    /HEAD_SHA: \$\{\{ github\.event\.workflow_run\.head_sha \}\}/,
  );
  assert.match(
    gateJob,
    /release: \$\{\{ steps\.main-head\.outputs\.release \}\}/,
  );
  const script = readStepScript(gateJob, 'main-head');
  const workDir = mkdtempSync(join(tmpdir(), 'jmlweb-publish-gate-'));

  try {
    git(workDir, 'init', '-q', '-b', 'main', 'repository');
    const repository = join(workDir, 'repository');
    const testedSha = commitToMain(repository, 'tested');
    const checkRelease = (env) =>
      runGateScript(script, workDir, {
        GITHUB_REPOSITORY: 'repository',
        GITHUB_EVENT_NAME: 'workflow_run',
        ...env,
      });

    assert.deepEqual(checkRelease({ HEAD_SHA: testedSha }), {
      status: 0,
      output: 'release=true',
    });
    log.success('tested commit is the head of main: released');

    commitToMain(repository, 'not tested yet');
    assert.deepEqual(checkRelease({ HEAD_SHA: testedSha }), {
      status: 0,
      output: 'release=false',
    });
    log.success('main moved past the tested commit: skipped');

    assert.deepEqual(
      checkRelease({ GITHUB_EVENT_NAME: 'workflow_dispatch', HEAD_SHA: '' }),
      { status: 0, output: 'release=true' },
    );
    log.success('manual run: released');

    const unreachable = checkRelease({
      GITHUB_REPOSITORY: 'missing',
      HEAD_SHA: testedSha,
    });
    assert.notEqual(unreachable.status, 0);
    assert.equal(unreachable.output, '');
    log.success('main cannot be read: gate fails');
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }
};

export const testPublishWorkflow = () => {
  log.section('Testing Publish Workflow Release Gate');

  const workflow = readFileSync(workflowPath, 'utf-8');
  const gateJob = readJob(workflow, 'gate');

  testTriggerCondition(gateJob);
  testVersionWaitsForGate(readJob(workflow, 'version'));
  testMainHeadCheck(gateJob);
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  testPublishWorkflow();
}
