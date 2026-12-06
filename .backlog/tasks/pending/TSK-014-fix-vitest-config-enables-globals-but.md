---
id: TSK-014
title: Fix: vitest-config enables globals but docs omit vitest/globals types, so the documented tsc --noEmit fails
status: pending
priority: P3
tags: []
created: 2026-12-05
source: report/RPT-014
depends-on: []
---

# Fix: vitest-config enables globals but docs omit vitest/globals types, so the documented tsc --noEmit fails

## Description

Source: RPT-014.

`@jmlweb/vitest-config` enables `globals: true` (packages/vitest-config/src/index.ts:33-34) and the docs recommend `tsc --noEmit` for type checking (packages/vitest-config/README.md:144,154; apps/docs/src/content/docs/testing/vitest.mdx:150,160), but never mention `"types": ["vitest/globals"]`. Globals-style tests then fail `tsc` with TS2593 "Cannot find name 'describe'" (reproduced with TypeScript 6.0.3).

Fix is docs-only: add the `types` setting (and note the TypeScript 6 `types: []` default) to the README and the docs page. Ship with a patch changeset for `@jmlweb/vitest-config` so the npm README updates.

## Acceptance Criteria

- [ ] packages/vitest-config/README.md documents adding "types": ["vitest/globals"] to tsconfig compilerOptions for globals-style tests, next to the tsc --noEmit guidance
- [ ] apps/docs/src/content/docs/testing/vitest.mdx carries the same guidance
- [ ] A globals-style test file (describe/it/expect without imports) in a project extending @jmlweb/tsconfig-base passes tsc --noEmit when the documented setting is applied
- [ ] pnpm validate:docs passes

## Notes

## Learnings

## Progress Log

- [2026-12-05] Created