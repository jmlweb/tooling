---
id: TSK-020
title: Fix: eslint-config-react crashes on every .jsx file because naming-convention needs type information
status: pending
priority: P2
tags: []
created: 2026-12-23
source: report/RPT-020
depends-on: []
---

# Fix: eslint-config-react crashes on every .jsx file because naming-convention needs type information

## Description

The `naming-convention` selector with `types: ['function']` at `packages/eslint-config-react/src/index.ts:69-73` also applies to `.jsx` files, which have no type information. ESLint throws and the whole run aborts.

Keep the typed selector on `.tsx` and give `.jsx` a variant that needs no type information, or turn the rule off there. See RPT-020 for the reproduction and LRN-026 for how the `types` option behaves.

## Acceptance Criteria

- [ ] Linting a .jsx file with @jmlweb/eslint-config-react completes without a rule crash
- [ ] A non-exported PascalCase arrow component in a .jsx file reports no @typescript-eslint/naming-convention error
- [ ] A regression test in packages/eslint-config-react/test covers .jsx and fails without the fix
- [ ] The existing .tsx naming-convention tests still pass
- [ ] The README describes how the naming convention applies to .jsx files
- [ ] A changeset is added for @jmlweb/eslint-config-react

## Notes

## Learnings

## Progress Log

- [2026-12-23] Created