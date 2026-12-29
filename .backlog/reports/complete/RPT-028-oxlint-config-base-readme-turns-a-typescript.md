---
id: RPT-028
title: oxlint-config-base README turns a TypeScript rule off with top-level rules, which has no effect
type: bug
severity: medium
status: triaged
created: 2026-12-29
triaged: 2026-12-29
task-id: TSK-028
---

## Summary

The "Extending the Configuration" example in the `@jmlweb/oxlint-config-base` README turns `typescript/no-non-null-assertion` off with a top-level `rules` entry. The rule stays on. The base config sets its TypeScript rules inside an override for `**/*.{ts,tsx,mts,cts}`, and that override wins over the top-level `rules` of the config that extends it.

A consumer who follows the README cannot turn off any rule set in that override, and gets no warning about it.

## Location

- `packages/oxlint-config-base/README.md:171-173`: the documented top-level `rules` entry.
- `packages/oxlint-config-base/src/index.ts:250-252`: the TypeScript rules are applied in an override.
- `packages/oxlint-config-base/src/index.ts:125`: `typescript/no-non-null-assertion` is one of them.

The docs site page `oxlint/base` is generated from this README and shows the same example.

## Reproduction

Scratch project with the packed `@jmlweb/oxlint-config-base@0.3.0`.

`oxlint.config.ts`:

```ts
import baseConfig from '@jmlweb/oxlint-config-base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [baseConfig],
  options: { typeAware: true },
  rules: {
    'typescript/no-non-null-assertion': 'off',
    'typescript/no-explicit-any': 'off',
  },
});
```

`src/a.ts`:

```ts
export const f = (m: Map<string, string>, x: any): string => m.get("a")! + String(x);
```

`npx oxlint src` exits 1, with the same output on Oxlint 1.87.0 and 1.100.0:

```text
src/a.ts:1:46: error typescript(no-explicit-any): Unexpected `any`. Specify a different type.
src/a.ts:1:62: error typescript(no-non-null-assertion): Forbidden non-null assertion.
```

Control: with the same two entries moved to `overrides: [{ files: ['**/*.ts'], rules: { ... } }]`, Oxlint 1.100.0 exits 0.

## Suggested fix

Show the change inside an override for TypeScript files, and state in the README that rules for TypeScript files must be changed there. Top-level `rules` still work for the rules the base config sets at the top level, such as the size limits.
