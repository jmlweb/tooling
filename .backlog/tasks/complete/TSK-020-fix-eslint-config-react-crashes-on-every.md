---
id: TSK-020
title: Fix: eslint-config-react crashes on every .jsx file because naming-convention needs type information
status: complete
priority: P2
tags: []
created: 2026-12-23
source: report/RPT-020
depends-on: []
started: 2026-12-25
completed: 2026-12-25
---

# Fix: eslint-config-react crashes on every .jsx file because naming-convention needs type information

## Description

The `naming-convention` selector with `types: ['function']` at `packages/eslint-config-react/src/index.ts:69-73` also applies to `.jsx` files, which have no type information. ESLint throws and the whole run aborts.

Keep the typed selector on `.tsx` and give `.jsx` a variant that needs no type information, or turn the rule off there. See RPT-020 for the reproduction and LRN-026 for how the `types` option behaves.

## Acceptance Criteria

- [x] Linting a .jsx file with @jmlweb/eslint-config-react completes without a rule crash
- [x] A non-exported PascalCase arrow component in a .jsx file reports no @typescript-eslint/naming-convention error
- [x] A regression test in packages/eslint-config-react/test covers .jsx and fails without the fix
- [x] The existing .tsx naming-convention tests still pass
- [x] The README describes how the naming convention applies to .jsx files
- [x] A changeset is added for @jmlweb/eslint-config-react

## Notes

## Learnings

- LRN-031: A types selector makes the whole naming-convention rule require type information
## Progress Log

- [2026-12-23] Created
- [2026-12-25] Started
- [2026-12-25] criterion 1 — evidence: eslint Item.jsx broken.js with the built config → no crash, only no-debugger in broken.js reported (2026-12-25)
- [2026-12-25] criterion 2 — evidence: pnpm --filter @jmlweb/eslint-config-react test → components.jsx reports no naming-convention error (2026-12-25)
- [2026-12-25] criterion 3 — evidence: same test command before the fix → both .jsx tests fail with 'rule which requires type information'; after → 7 pass, 0 fail (2026-12-25)
- [2026-12-25] criterion 4 — evidence: same test command → the 4 existing .tsx tests pass (2026-12-25)
- [2026-12-25] criterion 5 — evidence: git diff packages/eslint-config-react/README.md → .jsx paragraph added under Key rules; pnpm validate:docs → exit 0 (2026-12-25)
- [2026-12-25] criterion 6 — evidence: .changeset/eslint-config-react-jsx-naming.md → patch for @jmlweb/eslint-config-react (2026-12-25)
- [2026-12-25] Completed