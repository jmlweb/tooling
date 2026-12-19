---
id: RPT-016
title: Oxlint React integration test crashes since TypeScript 7 became npm latest
type: bug
severity: high
status: triaged
created: 2026-12-19
triaged: 2026-12-19
task-id: TSK-016
---

## Summary

The Oxc integration suite installs the Oxlint lint dependencies without pinning `typescript`, so pnpm auto-installs the `typescript` peer at npm `latest`. Since `typescript@7.1.2` became `latest` (2026-12-17T21:07Z), the `@jmlweb/oxlint-config-react` case crashes while Oxlint loads the config. `pnpm integration:test` (the CI `integration` job) will fail on the next run of `ci.yml`; the last green run on main (`984d942`, run 50003384407) started at 2026-12-17T07:44Z, before the release.

## Location

- `apps/integration-tests/scripts/test-oxc.mjs:204` — `installDependencies({ ...OXLINT_DEPS, ...testCase.peerDeps })` with no `typescript` entry (`OXLINT_DEPS` at line 23, React `peerDeps` around line 76).
- `packages/oxlint-config-react/README.md:153` documents the constraint the test violates: TypeScript < 6.1, because `@eslint-react/eslint-plugin` and `eslint-plugin-perfectionist` depend on `@typescript-eslint/utils`, which does not support TypeScript 7.
- Precedent fix: `apps/integration-tests/scripts/test-eslint.mjs:62-63` already pins `peerDeps.typescript = '~6.0.3'` for the same reason.

## Reproduction

Pack the packages and run `testOxcConfigs(packed)` from `apps/integration-tests/scripts/test-oxc.mjs` (or `pnpm integration:test`). Observed:

```text
Oxc config tests failed: Unexpected token 'F', "Failed to "... is not valid JSON
```

Running the same command by hand in the test project shows the cause:

```text
Failed to parse oxlint configuration file.
  x Failed to load config: /tmp/jmlweb-integration-tests/oxlint.config.ts
  | TypeError: Cannot read properties of undefined (reading 'Intrinsic')
  |     at file:///tmp/jmlweb-integration-tests/node_modules/.pnpm/ts-api-utils@2.5.0_typescript@7.1.2/node_modules/ts-api-utils/lib/index.js:781:40
```

`pnpm why typescript` in the test project resolves `typescript@7.1.2` through `@eslint-react/eslint-plugin`.

## Verification of the cause

- With `typescript@~6.0.3` added to the test project, the React config loads and `oxlint --format=json oxc-fixtures/Timer.tsx` reports every expected rule: `react-hooks(rules-of-hooks)`, `react(purity)`, `@eslint-react(web-api-no-leaked-timeout)`, `perfectionist(sort-jsx-props)`.
- `@jmlweb/oxlint-config-base` and `@jmlweb/oxlint-config-node` are not affected: with `typescript@7.1.2` installed, the node case still reports `node(no-path-concat)`, `n(prefer-node-protocol)`, `n(no-process-exit)`, `n(prefer-promises/fs)`.

## Suggested fix

Add `typescript: '~6.0.3'` to the React case `peerDeps` in `test-oxc.mjs`, with the same comment as `test-eslint.mjs`.
