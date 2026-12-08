---
id: TSK-014
title: Fix: vitest-config enables globals but docs omit vitest/globals types, so the documented tsc --noEmit fails
status: complete
priority: P3
tags: []
created: 2026-12-05
source: report/RPT-014
depends-on: []
started: 2026-12-07
completed: 2026-12-07
---

# Fix: vitest-config enables globals but docs omit vitest/globals types, so the documented tsc --noEmit fails

## Description

Source: RPT-014.

`@jmlweb/vitest-config` enables `globals: true` (packages/vitest-config/src/index.ts:33-34) and the docs recommend `tsc --noEmit` for type checking (packages/vitest-config/README.md:144,154; apps/docs/src/content/docs/testing/vitest.mdx:150,160), but never mention `"types": ["vitest/globals"]`. Globals-style tests then fail `tsc` with TS2593 "Cannot find name 'describe'" (reproduced with TypeScript 6.0.3).

Fix is docs-only: add the `types` setting (and note the TypeScript 6 `types: []` default) to the README and the docs page. Ship with a patch changeset for `@jmlweb/vitest-config` so the npm README updates.

## Acceptance Criteria

- [x] packages/vitest-config/README.md documents adding "types": ["vitest/globals"] to tsconfig compilerOptions for globals-style tests, next to the tsc --noEmit guidance
- [x] apps/docs/src/content/docs/testing/vitest.mdx carries the same guidance
- [x] A globals-style test file (describe/it/expect without imports) in a project extending @jmlweb/tsconfig-base passes tsc --noEmit when the documented setting is applied
- [x] pnpm validate:docs passes

## Notes

## Learnings

- LRN-025: Missing vitest globals report TS2582 on TypeScript 5.9 but TS2593 on TypeScript 6
## Progress Log

- [2026-12-05] Created
- [2026-12-07] Started
- [2026-12-07] criterion 1 — evidence: integration test reads packed README and asserts '"types": ["vitest/globals"]' → failed before README edit, passes after (2026-12-07)
- [2026-12-07] criterion 2 — evidence: rg 'vitest/globals' apps/docs/src/content/docs/testing/vitest.mdx → same tsconfig snippet and notes as README (2026-12-07)
- [2026-12-07] criterion 3 — evidence: apps/integration-tests testGlobalsTypeCheck (packed @jmlweb/tsconfig-base + vitest-config) → tsc --noEmit fails with "Cannot find name 'describe'" without types, passes with types: [vitest/globals] on TS 5.9.3; also passes with typescript@6.0.3 (2026-12-07)
- [2026-12-07] criterion 4 — evidence: pnpm validate:docs → exit 0, 'All documentation checks passed' (2026-12-07)
- [2026-12-07] Completed