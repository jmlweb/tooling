---
id: TSK-013
title: Fix: vitest-config docs recommend 'vitest typecheck', which runs no type check and exits 1
status: complete
priority: P4
tags: []
created: 2026-12-01
source: report/RPT-013
depends-on: []
started: 2026-12-03
completed: 2026-12-03
---

# Fix: vitest-config docs recommend 'vitest typecheck', which runs no type check and exits 1

## Description

### Description

The vitest-config README (lines 144, 154), its JSDoc (src/index.ts:16) and the docs page (apps/docs/src/content/docs/testing/vitest.mdx:150, :160) recommend `vitest typecheck`. Vitest 5 has no such subcommand: it treats `typecheck` as a file filter and exits 1 with "No test files found". See RPT-013 for the reproduction.

Fix: document a command that type checks, such as `tsc --noEmit` or `vitest --typecheck --run` (note that the Vitest flag only checks `*.test-d.ts` files by default). Update all three locations in the same change.

## Acceptance Criteria

- [x] packages/vitest-config/README.md, packages/vitest-config/src/index.ts JSDoc and apps/docs/src/content/docs/testing/vitest.mdx no longer mention vitest typecheck
- [x] The documented test:typecheck script exits 0 on a type-correct project and non-zero on a type error (verify in apps/example-nodejs-typescript-api)
- [x] Docs say which files the documented command type checks (vitest --typecheck only covers *.test-d.ts by default; tsc --noEmit covers the project)
- [x] A changeset records the patch bump for @jmlweb/vitest-config

## Notes

## Learnings

- LRN-024: turbo fails with 'Exec format error (os error 8)' on the hustle host; run tasks with pnpm -r instead
## Progress Log

- [2026-12-01] Created
- [2026-12-03] Started
- [2026-12-03] criterion 1 — evidence: rg -n 'vitest typecheck' packages/vitest-config apps/docs/src --glob '!CHANGELOG.md' → no matches, exit 1 (2026-12-03)
- [2026-12-03] criterion 2 — evidence: in apps/example-nodejs-typescript-api, 'vitest typecheck' → exit 1 (old docs); 'tsc --noEmit' → exit 0 clean, exit 2 with a temp src file assigning a string to a number (TS2322) (2026-12-03)
- [2026-12-03] criterion 3 — evidence: README, mdx and JSDoc state tsc --noEmit checks every file the tsconfig includes and vitest --typecheck only checks *.test-d.ts by default; pnpm docs:generate reproduces the hand-edited mdx (2026-12-03)
- [2026-12-03] criterion 4 — evidence: .changeset/vitest-config-typecheck-docs.md records '@jmlweb/vitest-config': patch (2026-12-03)
- [2026-12-03] Completed