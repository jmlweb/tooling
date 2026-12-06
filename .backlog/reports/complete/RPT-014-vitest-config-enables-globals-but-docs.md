---
id: RPT-014
title: vitest-config enables globals but docs omit vitest/globals types, so the documented tsc --noEmit fails
type: bug
severity: medium
status: triaged
created: 2026-12-05
triaged: 2026-12-05
task-id: TSK-014
---

## Summary

`@jmlweb/vitest-config` sets `globals: true` (packages/vitest-config/src/index.ts:33-34, "describe, it, expect without imports") and its docs tell users to type-check with `tsc --noEmit` (packages/vitest-config/README.md:144 and :154; apps/docs/src/content/docs/testing/vitest.mdx:150 and :160). Neither the README nor the docs page says to add `"types": ["vitest/globals"]` to `tsconfig.json`. Without it, every test written in the globals style the preset advertises fails type checking. TypeScript 6 defaults `types` to `[]`, and `vitest/globals` is never picked up automatically anyway (it is not an `@types/*` package).

## Reproduction

TypeScript 6.0.3 from the repo, test file in the globals style, tsconfig extending `@jmlweb/tsconfig-base`:

```ts
// src/a.test.ts
describe('x', () => { it('y', () => { expect(1).toBe(1); }); });
export {};
```

```json
{ "extends": "@jmlweb/tsconfig-base", "compilerOptions": { "noEmit": true }, "include": ["src"] }
```

`npx tsc -p tsconfig.json` output:

```
src/a.test.ts(1,1): error TS2593: Cannot find name 'describe'. Do you need to install type definitions for a test runner? ...
src/a.test.ts(1,23): error TS2593: Cannot find name 'it'. ...
src/a.test.ts(1,39): error TS2304: Cannot find name 'expect'.
```

The repo's own example apps import from `vitest` explicitly, so CI never exercises the globals style.

## Expected

The README and docs page explain that globals-style tests need `"types": ["vitest/globals"]` in `compilerOptions` (or that tests must import from `vitest`), so the documented `test:typecheck` script passes.
