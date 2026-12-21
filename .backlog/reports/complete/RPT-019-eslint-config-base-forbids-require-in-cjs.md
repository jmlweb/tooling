---
id: RPT-019
title: eslint-config-base forbids require() in .cjs files because the recommended preset is not scoped to TypeScript
type: bug
severity: medium
status: triaged
created: 2026-12-21
triaged: 2026-12-21
task-id: TSK-019
---

## Summary

`@jmlweb/eslint-config-base` spreads `tseslint.configs.recommended` without restricting it to TypeScript files. Its rules therefore run on JavaScript too, and `@typescript-eslint/no-require-imports` reports every `require()` in a `.cjs` file, where `require()` is the normal way to import. `@jmlweb/eslint-config-node` inherits it, although it covers `**/*.cjs` and enables `n/no-missing-require` for those files.

RPT-010 / TSK-010 scoped `strictTypeChecked` and `stylisticTypeChecked` to TypeScript, but left `recommended` unscoped.

## Location

- `packages/eslint-config-base/src/index.ts:27`: `...tseslint.configs.recommended`, next to the two scoped presets at lines 28-29.
- `packages/eslint-config-base/README.md:102`: says the TypeScript rules apply to `**/*.ts` and `**/*.tsx`, and that `.js`, `.mjs` and `.cjs` get the rules from `base-js`. Line 120 lists `no-require-imports` among the TypeScript rules.
- `packages/eslint-config-base/test/index.test.mjs`: the JavaScript cases only assert that `no-debugger` is reported, so extra rules go unnoticed.

## Reproduction

Lint this source as `common.cjs` through the ESLint Node API (`overrideConfigFile: true`) with the built configs, declaring `require` and `module` as globals:

```js
const path = require('path');
module.exports = { path };
```

Output:

```text
base-js common.cjs []
base common.cjs ["1:14 @typescript-eslint/no-require-imports"]
```

`eslint .` with the built `@jmlweb/eslint-config-node` gives the same error on a `.cjs` file:

```text
d.cjs  1:11  error  A `require()` style import is forbidden  @typescript-eslint/no-require-imports
```

## Suggested fix

Wrap the preset like the other two: `...scopeToTypeScript(tseslint.configs.recommended)`. Giving the unscoped rule entries of the built config `files: ['**/*.ts', '**/*.tsx']` made `common.cjs` report nothing. Check that `.mts` and `.cts` files keep the `recommended` rules they get today (`no-explicit-any` is currently reported on both).
