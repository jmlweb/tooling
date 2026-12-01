---
id: TSK-012
title: Fix: tsconfig-node Quick Start fails on TypeScript 6: Node globals and node: modules unresolved
status: complete
priority: P3
tags: []
created: 2026-11-29
source: report/RPT-012
depends-on: []
started: 2026-12-01
completed: 2026-12-01
---

# Fix: tsconfig-node Quick Start fails on TypeScript 6: Node globals and node: modules unresolved

## Description

`@jmlweb/tsconfig-node` does not set `compilerOptions.types`. TypeScript 6 defaults `types` to `[]`, so `@types/node` is ignored and the README Quick Start fails with TS2591 on `node:fs/promises` and `process`, and TS2584 on `console`. See RPT-012 for the reproduction.

Fix: add `"types": ["node"]` to `packages/tsconfig-node/tsconfig.json` (line 5-7), update `packages/tsconfig-node/README.md` install command and Configuration Details, and cover it with a typecheck test.

## Acceptance Criteria

- [x] packages/tsconfig-node/tsconfig.json sets compilerOptions.types to ["node"]
- [x] A project using the README Quick Start tsconfig with @types/node installed typechecks a node: import and process/console usage under TypeScript 6 with tsc exit 0
- [x] tsconfig-node README lists @types/node in the install command and documents the types option in Configuration Details
- [x] A test or integration check covers typechecking Node code with the preset
- [x] A changeset records the patch bump for @jmlweb/tsconfig-node

## Notes

## Learnings

- LRN-023: tsconfig integration tests pin TypeScript 5, masking TS 6 types bugs
## Progress Log

- [2026-11-29] Created
- [2026-12-01] Started
- [2026-12-01] criterion 1 — evidence: packages/tsconfig-node/tsconfig.json compilerOptions → {lib: [ES2022], types: [node]} (2026-12-01)
- [2026-12-01] criterion 2 — evidence: packed tsconfig-base+tsconfig-node consumer with README Quick Start tsconfig, typescript 6.0.3, @types/node ^26.6.11, src importing node:fs/promises and using process/console; npx tsc -p tsconfig.json → red before fix (TS2591 node:fs/promises, TS2591 process, TS2584 console), exit 0 after (2026-12-01)
- [2026-12-01] criterion 3 — evidence: README and docs node.mdx install command adds @types/node, Configuration Details has types row plus TS2688 note; pnpm validate:docs → All documentation checks passed (2026-12-01)
- [2026-12-01] criterion 4 — evidence: integration test testNodeCodeTypechecksWithQuickStart in apps/integration-tests/scripts/test-tsconfig.mjs; full integration suite (build step swapped for pnpm -r build per LRN-019) → All integration tests passed (2026-12-01)
- [2026-12-01] criterion 5 — evidence: .changeset/tsconfig-node-types-node.md → '@jmlweb/tsconfig-node': patch (2026-12-01)
- [2026-12-01] Completed