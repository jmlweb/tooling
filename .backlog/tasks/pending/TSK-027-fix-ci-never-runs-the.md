---
id: TSK-027
title: Fix: CI never runs the package unit tests
status: pending
priority: P3
tags: []
created: 2026-12-27
source: report/RPT-027
depends-on: []
---

# Fix: CI never runs the package unit tests

## Description

Seven packages have `test/*.test.mjs` suites, but `.github/workflows/ci.yml` only runs `pnpm integration:test` (line 167). A regression they catch can be merged and published. See RPT-027 for the CI log evidence.

Run the `test` scripts of `./packages/*` after their dependencies are built. A new job must also be added to the `needs` list and result check of `status-check`. This task requires editing a file under `.github/workflows/`.

## Acceptance Criteria

- [ ] The CI workflow runs the test script of every package in packages/ on pushes to main and on pull requests
- [ ] A failing package unit test makes CI Status Check fail
- [ ] The unit test step does not run apps/integration-tests, which rebuilds every dist folder and breaks tests running next to it
- [ ] docs/CI.md describes the new job or step

## Notes

## Learnings

## Progress Log

- [2026-12-27] Created