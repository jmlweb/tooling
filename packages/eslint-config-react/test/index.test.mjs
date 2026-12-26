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
  'components.jsx':
    'const Item = () => <li />;\n\nfunction Footer() {\n  return <footer />;\n}\n\nexport const List = () => (\n  <ul>\n    <Item />\n    <Footer />\n  </ul>\n);\n',
  'snake-case.jsx':
    'const list_item = () => <li />;\n\nexport const List = () => <ul>{list_item()}</ul>;\n',
  'snake-case-class.jsx': 'class my_widget {}\n\nexport { my_widget };\n',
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

    await t.test(
      'allows non-exported PascalCase components in .jsx without type information',
      async () => {
        assert.deepEqual(await lint('components.jsx'), []);
      },
    );

    await t.test('still rejects snake_case variables in .jsx', async () => {
      const errors = await lint('snake-case.jsx');
      assert.equal(errors.length, 1);
      assert.match(errors[0].message, /list_item/);
    });

    await t.test('rejects non-PascalCase class names in .jsx', async () => {
      const errors = await lint('snake-case-class.jsx');
      assert.equal(errors.length, 1);
      assert.match(errors[0].message, /my_widget/);
    });
  });
} finally {
  await rm(cwd, { recursive: true, force: true });
}
