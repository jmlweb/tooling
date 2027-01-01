---
id: RPT-030
title: vitest-config silently skips .mts, .cts, .mjs and .cjs test files
type: bug
severity: medium
status: triaged
created: 2026-12-31
triaged: 2026-12-31
task-id: TSK-030
---

## Summary

`@jmlweb/vitest-config` sets `test.include` to a pattern that only matches `.ts`, `.tsx`, `.js` and `.jsx`. Vitest's own default also matches the `.mts`, `.cts`, `.mjs` and `.cjs` variants. A project that adopts the config stops running those tests, and the run still exits 0 as long as one other test file exists.

`coverage.include` has the same gap: source files with those extensions are missing from the report, so the 80% thresholds never apply to them.

`@jmlweb/oxlint-config-base` already treats all eight extensions as test files (`packages/oxlint-config-base/src/index.ts:277`).

## Location

- `packages/vitest-config/src/index.ts:76`: `include: ['**/*.{test,spec}.{ts,tsx,js,jsx}']`
- `packages/vitest-config/src/index.ts:56`: `coverage.include: ['src/**/*.{ts,tsx,js,jsx}']`
- `packages/vitest-config/README.md:114` and `:118`: the same patterns, with no mention that they are narrower than Vitest's defaults

## Reproduction

Scratch project with the packed `@jmlweb/vitest-config@4.0.0` and Vitest 4.1.12, using the README Quick Start config. `src/a.test.ts` passes. `src/b.test.mts`, `src/b.test.cts`, `src/b.test.mjs` and `src/b.test.cjs` each contain `expect(1).toBe(2)`.

`npx vitest run` with the shared config reports success:

```text
 Test Files  1 passed (1)
      Tests  1 passed (1)
```

Control: the same files with only `globals: true` and Vitest's default `include`:

```text
 Test Files  4 failed | 1 passed (5)
      Tests  4 failed | 1 passed (5)
```

Coverage: with an untested `src/lib.mts` as the only source file, `npx vitest run --coverage` reports `0/0` and passes. With the wider pattern below it lists `lib.mts` at 0% and fails the thresholds.

## Suggested fix

Use `**/*.{test,spec}.?(c|m)[jt]s?(x)` for `include` and `src/**/*.?(c|m)[jt]s?(x)` for `coverage.include`. Both were checked in the scratch project. The test, spec, declaration and config patterns in `coverage.exclude` need the same extensions.

Consumers may see tests run, or coverage drop, that were skipped before, so the changeset must say so.
