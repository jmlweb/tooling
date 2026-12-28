---
id: TSK-024
title: Fix: eslint-config-base-js and oxlint-config-base lint .cjs files as ES modules and reject require and module
status: pending
priority: P3
tags: []
created: 2026-12-25
source: report/RPT-024
depends-on: []
---

# Fix: eslint-config-base-js and oxlint-config-base lint .cjs files as ES modules and reject require and module

## Description

`packages/eslint-config-base-js/src/index.ts:13-16` applies `sourceType: 'module'` to `**/*.cjs`, and `packages/oxlint-config-base/src/index.ts` enables `no-undef` there without a CommonJS environment. Both reject `require` and `module`.

RPT-024 has the reproduction and the two overrides that fixed it in a scratch project. Node.js globals such as `__dirname` and `process` stay the consumer's choice in the base configs. TSK-019 covers the separate `@typescript-eslint` errors on `.cjs` files.

## Acceptance Criteria

- [ ] Linting a .cjs file that uses require() and module.exports with @jmlweb/eslint-config-base-js reports no no-undef error for them
- [ ] A .cjs file with a top-level return produces no parsing error with @jmlweb/eslint-config-base-js
- [ ] The same require() and module.exports file reports no no-undef error for them with @jmlweb/oxlint-config-base
- [ ] .js and .mjs files are still linted as ES modules
- [ ] Regression tests cover both packages and fail without the fix
- [ ] The READMEs of both packages describe how .cjs files are handled
- [ ] A changeset is added for @jmlweb/eslint-config-base-js and @jmlweb/oxlint-config-base

## Notes

## Learnings

## Progress Log

- [2026-12-25] Created
- [2026-12-28] eslint-config-base-js is deprecated and removed (2026-12-29). Only the oxlint-config-base half of this task still applies