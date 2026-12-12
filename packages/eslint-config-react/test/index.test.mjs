import { ESLint } from 'eslint';
import assert from 'node:assert/strict';
import { mkdtemp, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import config from '../src/index.ts';

const NAMING_CONVENTION = '@typescript-eslint/naming-convention';

// Mirrors React's MemoExoticComponent: the wrapper result has a call signature
const MEMO_DECLARATION =
  'declare function memo<P>(component: (props: P) => unknown): {\n  (props: P): unknown;\n  displayName?: string;\n};\n';

const SOURCES = {
  'private-arrow.tsx':
    'const Item = () => <li />;\n\nexport const List = () => (\n  <ul>\n    <Item />\n  </ul>\n);\n',
  'private-memo.tsx': `${MEMO_DECLARATION}\nconst Item = memo(() => <li />);\n\nexport const List = () => (\n  <ul>\n    <Item />\n  </ul>\n);\n`,
  'exported.tsx':
    'export const Button = () => <button type="button" />;\n\nexport function Card() {\n  return <div />;\n}\n',
  'pascal-data.tsx':
    'const Settings = { size: 1 };\n\nexport const readSize = () => Settings.size;\n',
};

const TSCONFIG = {
  compilerOptions: { strict: true, jsx: 'preserve', noEmit: true },
  include: ['**/*.ts', '**/*.tsx'],
};

const namingErrorsOf = (result) =>
  result.messages.filter((message) => message.ruleId === NAMING_CONVENTION);

const createProject = async () => {
  // realpath: typescript-eslint matches files against the resolved tsconfig path
  const cwd = await realpath(
    await mkdtemp(join(tmpdir(), 'eslint-config-react-')),
  );
  await writeFile(join(cwd, 'tsconfig.json'), JSON.stringify(TSCONFIG));
  await Promise.all(
    Object.entries(SOURCES).map(([file, source]) =>
      writeFile(join(cwd, file), source),
    ),
  );
  return cwd;
};

const cwd = await createProject();
const eslint = new ESLint({
  cwd,
  overrideConfigFile: true,
  overrideConfig: config,
});

const lint = async (file) => {
  const [result] = await eslint.lintFiles([file]);
  assert.equal(result.fatalErrorCount, 0);
  return namingErrorsOf(result);
};

try {
  await test('eslint-config-react naming convention', async (t) => {
    await t.test(
      'allows a non-exported PascalCase arrow component',
      async () => {
        assert.deepEqual(await lint('private-arrow.tsx'), []);
      },
    );

    await t.test(
      'allows a non-exported PascalCase memo component',
      async () => {
        assert.deepEqual(await lint('private-memo.tsx'), []);
      },
    );

    await t.test(
      'allows exported arrow and function declaration components',
      async () => {
        assert.deepEqual(await lint('exported.tsx'), []);
      },
    );

    await t.test(
      'rejects a non-exported PascalCase data variable',
      async () => {
        const errors = await lint('pascal-data.tsx');
        assert.equal(errors.length, 1);
        assert.match(errors[0].message, /Settings/);
      },
    );
  });
} finally {
  await rm(cwd, { recursive: true, force: true });
}
