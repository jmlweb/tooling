---
id: TSK-013
title: Fix: vitest-config docs recommend 'vitest typecheck', which runs no type check and exits 1
status: pending
priority: P4
tags: []
created: 2026-12-01
source: report/RPT-013
depends-on: []
---

# Fix: vitest-config docs recommend 'vitest typecheck', which runs no type check and exits 1

## Description

### Description

The vitest-config README (lines 144, 154), its JSDoc (src/index.ts:16) and the docs page (apps/docs/src/content/docs/testing/vitest.mdx:150, :160) recommend `vitest typecheck`. Vitest 5 has no such subcommand: it treats `typecheck` as a file filter and exits 1 with "No test files found". See RPT-013 for the reproduction.

Fix: document a command that type checks, such as `tsc --noEmit` or `vitest --typecheck --run` (note that the Vitest flag only checks `*.test-d.ts` files by default). Update all three locations in the same change.

## Acceptance Criteria

- [ ] packages/vitest-config/README.md, packages/vitest-config/src/index.ts JSDoc and apps/docs/src/content/docs/testing/vitest.mdx no longer mention vitest typecheck
- [ ] The documented test:typecheck script exits 0 on a type-correct project and non-zero on a type error (verify in apps/example-nodejs-typescript-api)
- [ ] Docs say which files the documented command type checks (vitest --typecheck only covers *.test-d.ts by default; tsc --noEmit covers the project)
- [ ] A changeset records the patch bump for @jmlweb/vitest-config

## Notes

## Learnings

## Progress Log

- [2026-12-01] Created