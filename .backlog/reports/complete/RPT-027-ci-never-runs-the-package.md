---
id: RPT-027
title: CI never runs the package unit tests
type: finding
severity: medium
status: triaged
created: 2026-12-27
triaged: 2026-12-27
task-id: TSK-027
---

## Summary

Seven packages have unit tests, but no workflow runs them. A pull request that breaks one passes CI, and the publish workflow then releases it, because its gate only requires a successful `CI` run.

## Location

- `.github/workflows/ci.yml:167`: the only test command in the workflow is `pnpm integration:test`, which root `package.json` filters to `@jmlweb/integration-tests`
- `package.json:24`: `"test": "turbo run test"` is never called from `.github/`
- `README.md:135` asks contributors to run `pnpm validate && pnpm test`, so the check relies on each contributor

Affected: `eslint-config-base`, `eslint-config-react`, `jest-config`, `tsconfig-internal`, `tsdown-config-base`, `tsup-config-base` and `vite-config` (`test/*.test.mjs`). They hold the regression tests of earlier fixes.

## Observed output

The log of the successful `CI` run 51900085841 on `main` has no match for `node --test`, `turbo run test` or the `ℹ pass` line of the Node.js test runner. The commands it ran were `ci-build.mjs`, `test-pack.mjs`, two filtered `pnpm build` calls, `check:exports`, `format:check`, `integration:test`, `lint`, `lint:root`, `syncpack:check` and `validate:packages`.

All 74 unit tests pass locally on this commit, so enabling them should not turn CI red.

## Note for the fix

`apps/integration-tests` also defines a `test` script, and it runs `pnpm build`, which cleans every `dist/`. Running it next to the unit tests made `eslint-config-base` fail with `ERR_MODULE_NOT_FOUND` for `eslint-config-base-js/dist/index.js`. The same tests passed 7/7 on their own. The CI step must exclude the integration package.
