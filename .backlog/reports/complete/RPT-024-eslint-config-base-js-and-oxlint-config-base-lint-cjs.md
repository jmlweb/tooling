---
id: RPT-024
title: eslint-config-base-js and oxlint-config-base lint .cjs files as ES modules and reject require and module
type: bug
severity: medium
status: triaged
created: 2026-12-25
triaged: 2026-12-25
task-id: TSK-024
---

## Summary

`@jmlweb/eslint-config-base-js` lists `**/*.cjs` among its files but sets `sourceType: 'module'` for all of them. CommonJS files then report `require` and `module` as undefined, and valid CommonJS syntax such as a top-level `return` is a parsing error. `@jmlweb/eslint-config-base` inherits the undefined globals.

`@jmlweb/oxlint-config-base`, the recommended replacement, enables `no-undef` for every file without a CommonJS environment, so it reports the same globals.

This is separate from TSK-019, which only covers the `@typescript-eslint` rules on `.cjs` files. After that fix, `no-undef` still fails.

## Location

- `packages/eslint-config-base-js/src/index.ts:13-16`: `files` includes `**/*.cjs` and `sourceType` is `'module'`.
- `packages/eslint-config-base-js/README.md:102-104`: documents both values.
- `packages/oxlint-config-base/src/index.ts:53` and `:229`: `eslint/no-undef` in the rules that apply to every file.

## Reproduction

`a.cjs`:

```js
const path = require('node:path');

module.exports = { path, dir: __dirname };
```

`ret.cjs`:

```js
if (!process.argv[2]) return;
```

Linted through the ESLint Node API with the built configs:

```text
base-js a.cjs    1 no-undef: 'require' is not defined.
                 3 no-undef: 'module' is not defined.
                 3 no-undef: '__dirname' is not defined.
base-js ret.cjs  1 Parsing error: 'return' outside of function
```

Oxlint 1.98.0 with a config that extends `@jmlweb/oxlint-config-base`:

```text
a.cjs:1:14: 'require' is not defined. [Error/eslint(no-undef)]
a.cjs:3:31: '__dirname' is not defined. [Error/eslint(no-undef)]
a.cjs:3:1: 'module' is not defined. [Error/eslint(no-undef)]
```

Controls:

- ESLint with an extra `{ files: ['**/*.cjs'], languageOptions: { sourceType: 'commonjs' } }`: only `__dirname` and `process` remain. They are Node.js globals, which the base configs leave to the consumer.
- Oxlint with an extra override `{ files: ['**/*.cjs'], env: { commonjs: true } }`: only `__dirname` remains.

Adding `globals.node`, as the `base-js` README shows, defines the globals. It does not change `sourceType`, so it does not address the parsing error.

## Suggested fix

Set `sourceType: 'commonjs'` for `**/*.cjs` in `eslint-config-base-js`, and add the `commonjs` override shown above to `oxlint-config-base`. Update the README tables.
