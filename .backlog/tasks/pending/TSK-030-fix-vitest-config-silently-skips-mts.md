---
id: TSK-030
title: Fix: vitest-config silently skips .mts, .cts, .mjs and .cjs test files
status: pending
priority: P3
tags: []
created: 2026-12-31
source: report/RPT-030
depends-on: []
---

# Fix: vitest-config silently skips .mts, .cts, .mjs and .cjs test files

## Description

`packages/vitest-config/src/index.ts:76` narrows Vitest's default `include` to four extensions, so tests in `.mts`, `.cts`, `.mjs` and `.cjs` files are skipped without a warning. `coverage.include` on line 56 has the same gap.

RPT-030 has the reproduction and the patterns that fixed it in a scratch project.

## Acceptance Criteria

- [ ] With the README Quick Start config, a failing src/b.test.mts, .cts, .mjs or .cjs makes vitest run exit non-zero
- [ ] Untested .mts, .cts, .mjs and .cjs files under src appear in the coverage report
- [ ] Test, spec, declaration and config files with those extensions are excluded from coverage
- [ ] A regression test covers these cases and fails without the fix
- [ ] The README table and the tracked docs site page testing/vitest show the new patterns
- [ ] A changeset for @jmlweb/vitest-config says that previously skipped tests now run and coverage may drop

## Notes

## Learnings

## Progress Log

- [2026-12-31] Created