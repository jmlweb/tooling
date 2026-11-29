---
id: TSK-012
title: Fix: tsconfig-node Quick Start fails on TypeScript 6: Node globals and node: modules unresolved
status: pending
priority: P3
tags: []
created: 2026-11-29
source: report/RPT-012
depends-on: []
---

# Fix: tsconfig-node Quick Start fails on TypeScript 6: Node globals and node: modules unresolved

## Description

`@jmlweb/tsconfig-node` does not set `compilerOptions.types`. TypeScript 6 defaults `types` to `[]`, so `@types/node` is ignored and the README Quick Start fails with TS2591 on `node:fs/promises` and `process`, and TS2584 on `console`. See RPT-012 for the reproduction.

Fix: add `"types": ["node"]` to `packages/tsconfig-node/tsconfig.json` (line 5-7), update `packages/tsconfig-node/README.md` install command and Configuration Details, and cover it with a typecheck test.

## Acceptance Criteria

- [ ] packages/tsconfig-node/tsconfig.json sets compilerOptions.types to ["node"]
- [ ] A project using the README Quick Start tsconfig with @types/node installed typechecks a node: import and process/console usage under TypeScript 6 with tsc exit 0
- [ ] tsconfig-node README lists @types/node in the install command and documents the types option in Configuration Details
- [ ] A test or integration check covers typechecking Node code with the preset
- [ ] A changeset records the patch bump for @jmlweb/tsconfig-node

## Notes

## Learnings

## Progress Log

- [2026-11-29] Created