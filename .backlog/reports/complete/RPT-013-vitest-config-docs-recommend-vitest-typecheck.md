---
id: RPT-013
title: vitest-config docs recommend 'vitest typecheck', which runs no type check and exits 1
type: bug
severity: low
status: triaged
created: 2026-12-01
triaged: 2026-12-01
task-id: TSK-013
---

## Summary

The `@jmlweb/vitest-config` README and the docs site tell users to type check with `vitest typecheck`. Vitest has no `typecheck` subcommand (removed in Vitest 1). The CLI treats `typecheck` as a test-file name filter, finds no file, and exits 1. Users who copy the documented `test:typecheck` script get a failing script that never type checks.

## Locations

- packages/vitest-config/README.md:144 (`"test:typecheck": "vitest typecheck"`)
- packages/vitest-config/README.md:154 (`run \`vitest typecheck\` separately`)
- packages/vitest-config/src/index.ts:16 (JSDoc note)
- apps/docs/src/content/docs/testing/vitest.mdx:150 and :160 (same text)

## Reproduction

In apps/example-nodejs-typescript-api (vitest 5.1.2, which uses `@jmlweb/vitest-config`):

```
$ npx vitest typecheck --run
 RUN  v5.1.2 .../apps/example-nodejs-typescript-api
No test files found, exiting with code 1
filter: typecheck
include: **/*.{test,spec}.{ts,tsx,js,jsx}
exit=1
```

`npx vitest --help` lists `--typecheck  Enable typechecking alongside tests`. That flag is the current way.

## Suggested fix

Replace `vitest typecheck` with `vitest --typecheck --run` (or `tsc --noEmit`) in the README, the docs page and the JSDoc. Add a changeset for the README/JSDoc change.
