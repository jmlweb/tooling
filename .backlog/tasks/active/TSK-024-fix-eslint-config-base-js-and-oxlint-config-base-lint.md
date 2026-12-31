---
id: TSK-024
title: Fix: eslint-config-base-js and oxlint-config-base lint .cjs files as ES modules and reject require and module
status: blocked
priority: P3
tags: []
created: 2026-12-25
source: report/RPT-024
depends-on: []
started: 2026-12-31
blocked-by: Criteria 1 and 2, and the eslint-config-base-js half of 5, 6 and 7, cannot be met: the package was deprecated on npm and removed from this repository (#351). The oxlint-config-base half is done; drop those criteria to complete the task
---

# Fix: eslint-config-base-js and oxlint-config-base lint .cjs files as ES modules and reject require and module

## Description

`packages/eslint-config-base-js/src/index.ts:13-16` applies `sourceType: 'module'` to `**/*.cjs`, and `packages/oxlint-config-base/src/index.ts` enables `no-undef` there without a CommonJS environment. Both reject `require` and `module`.

RPT-024 has the reproduction and the two overrides that fixed it in a scratch project. Node.js globals such as `__dirname` and `process` stay the consumer's choice in the base configs. TSK-019 covers the separate `@typescript-eslint` errors on `.cjs` files.

## Acceptance Criteria

- [ ] Linting a .cjs file that uses require() and module.exports with @jmlweb/eslint-config-base-js reports no no-undef error for them
- [ ] A .cjs file with a top-level return produces no parsing error with @jmlweb/eslint-config-base-js
- [x] The same require() and module.exports file reports no no-undef error for them with @jmlweb/oxlint-config-base
- [x] .js and .mjs files are still linted as ES modules
- [ ] Regression tests cover both packages and fail without the fix
- [ ] The READMEs of both packages describe how .cjs files are handled
- [ ] A changeset is added for @jmlweb/eslint-config-base-js and @jmlweb/oxlint-config-base

## Notes

## Learnings

- LRN-037: node:test root after hook runs between top-level awaited tests
## Progress Log

- [2026-12-25] Created
- [2026-12-28] eslint-config-base-js is deprecated and removed (2026-12-29). Only the oxlint-config-base half of this task still applies
- [2026-12-31] Started
- [2026-12-31] criterion 3 — evidence: pnpm --filter @jmlweb/oxlint-config-base test → '.cjs files know require and module' fails before the override, passes after (2026-12-31)
- [2026-12-31] criterion 4 — evidence: pnpm --filter @jmlweb/oxlint-config-base test → .js and .mjs cases still report require and module as undefined and accept import/export (2026-12-31)
- [2026-12-31] criteria 5, 6 and 7 — oxlint-config-base half done: packages/oxlint-config-base/test/commonjs.test.mjs (2 of 4 tests fail without the fix), README CommonJS files paragraph, .changeset/oxlint-config-base-commonjs-files.md. Left unticked because they also name eslint-config-base-js (2026-12-31)
- [2026-12-31] Blocked: Criteria 1 and 2, and the eslint-config-base-js half of 5, 6 and 7, cannot be met: the package was deprecated on npm and removed from this repository (#351). The oxlint-config-base half is done; drop those criteria to complete the task