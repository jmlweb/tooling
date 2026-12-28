---
id: TSK-027
title: Fix: CI never runs the package unit tests
status: complete
priority: P3
tags: []
created: 2026-12-27
source: report/RPT-027
depends-on: []
completed: 2026-12-28
started: 2026-12-28
---

# Fix: CI never runs the package unit tests

## Description

Seven packages have `test/*.test.mjs` suites, but `.github/workflows/ci.yml` only runs `pnpm integration:test` (line 167). A regression they catch can be merged and published. See RPT-027 for the CI log evidence.

Run the `test` scripts of `./packages/*` after their dependencies are built. A new job must also be added to the `needs` list and result check of `status-check`. This task requires editing a file under `.github/workflows/`.

## Acceptance Criteria

- [x] The CI workflow runs the test script of every package in packages/ on pushes to main and on pull requests — evidence: ci.yml unit-test job runs pnpm turbo run test --filter=./packages/* on push and pull_request; Unit Tests job passed on main CI run for 79ea3f7 (2026-12-28) (2026-12-28)
- [x] A failing package unit test makes CI Status Check fail — evidence: grep ci.yml: status-check needs unit-test and fails unless needs.unit-test.result is success (2026-12-28) (2026-12-28)
- [x] The unit test step does not run apps/integration-tests, which rebuilds every dist folder and breaks tests running next to it — evidence: grep ci.yml: filter ./packages/* excludes apps/integration-tests (2026-12-28) (2026-12-28)
- [x] docs/CI.md describes the new job or step — evidence: docs/CI.md, ci.yml job list: unit-test entry (2026-12-28) (2026-12-28)

## Notes

## Learnings

- LRN-034: Changesets rejects a changeset that mixes ignored and released packages
- LRN-035: pnpm hoisted links dangle after an install from a deleted git worktree
## Progress Log

- [2026-12-27] Created
- [2026-12-28] Shipped in PR 335 (10550db). turbo test task now depends on the package own build, verified from a tree with every dist deleted
- [2026-12-28] Completed