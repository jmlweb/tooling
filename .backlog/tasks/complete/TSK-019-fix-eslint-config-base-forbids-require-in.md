---
id: TSK-019
title: Fix: eslint-config-base forbids require() in .cjs files because the recommended preset is not scoped to TypeScript
status: complete
priority: P3
tags: []
created: 2026-12-21
source: report/RPT-019
depends-on: []
completed: 2026-12-28
started: 2026-12-28
---

# Fix: eslint-config-base forbids require() in .cjs files because the recommended preset is not scoped to TypeScript

## Description

`tseslint.configs.recommended` is spread unscoped at `packages/eslint-config-base/src/index.ts:27`, so its rules also run on JavaScript, against the README. Scope it to TypeScript files as TSK-010 did for the two type-checked presets.

`TYPESCRIPT_FILES` only lists `.ts` and `.tsx`; reusing it as is would drop the `recommended` rules from `.mts` and `.cts`. See RPT-019 for the reproduction.

## Acceptance Criteria

- [ ] Linting a .cjs file that calls require() with @jmlweb/eslint-config-base reports no @typescript-eslint rule
- [ ] A regression test in packages/eslint-config-base/test covers that case and fails without the fix
- [ ] The .ts and .tsx files still report @typescript-eslint/no-require-imports and no-explicit-any
- [ ] The .mts and .cts files keep reporting @typescript-eslint/no-explicit-any
- [ ] A changeset is added for @jmlweb/eslint-config-base

## Notes

## Learnings

## Progress Log

- [2026-12-21] Created
- [2026-12-28] Closed without a fix: the package is deprecated on npm and removed from the repository (2026-12-29), so the acceptance criteria no longer apply
- [2026-12-28] Completed