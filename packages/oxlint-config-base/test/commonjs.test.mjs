import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const builtConfigUrl = new URL('../dist/index.js', import.meta.url).href;

const COMMONJS_SOURCE = `const path = require('node:path');

module.exports = { path, dir: __dirname };
`;

const project = mkdtempSync(join(tmpdir(), 'oxlint-config-base-'));
// A root `after` hook can run between top-level awaited tests
process.on('exit', () => {
  rmSync(project, { recursive: true, force: true });
});

// Extends the config the way a consumer does: Oxlint drops some settings from
// extended configs, so linting with the config directly would prove less
writeFileSync(
  join(project, 'oxlint.config.mts'),
  `import baseConfig from '${builtConfigUrl}';

export default { extends: [baseConfig] };
`,
);

const lint = (filename, source) => {
  writeFileSync(join(project, filename), source);
  const { stdout, stderr } = spawnSync(
    'oxlint',
    ['-c', 'oxlint.config.mts', '--format=json', filename],
    { cwd: project, encoding: 'utf8' },
  );
  assert.ok(stdout.startsWith('{'), `Oxlint did not run: ${stdout}${stderr}`);
  const { diagnostics, number_of_files: fileCount } = JSON.parse(stdout);
  assert.equal(fileCount, 1);
  return diagnostics;
};

const undefinedNames = (diagnostics) =>
  diagnostics
    .filter(({ code }) => code === 'eslint(no-undef)')
    .map(({ message }) => /'(.+?)'/.exec(message)[1])
    .toSorted();

await test('.cjs files know require and module, but not Node.js globals', () => {
  assert.deepEqual(undefinedNames(lint('config.cjs', COMMONJS_SOURCE)), [
    '__dirname',
  ]);
});

await test('.cjs files accept a top-level return', () => {
  assert.deepEqual(
    lint('return.cjs', 'if (!module.parent) return;\nmodule.exports = {};\n'),
    [],
  );
});

for (const extension of ['js', 'mjs']) {
  await test(`.${extension} files are linted as ES modules`, () => {
    assert.deepEqual(
      undefinedNames(lint(`commonjs.${extension}`, COMMONJS_SOURCE)),
      ['__dirname', 'module', 'require'],
    );
    assert.deepEqual(
      lint(
        `esm.${extension}`,
        "import { join } from 'node:path';\n\nexport const file = join('a', 'b');\n",
      ),
      [],
    );
  });
}
