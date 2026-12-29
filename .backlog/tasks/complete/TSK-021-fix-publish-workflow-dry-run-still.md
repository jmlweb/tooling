---
id: TSK-021
title: Fix: Publish workflow dry-run still pushes the version commit to main
status: complete
priority: P3
tags: []
created: 2026-12-23
source: report/RPT-021
depends-on: []
started: 2026-12-29
completed: 2026-12-29
---

# Fix: Publish workflow dry-run still pushes the version commit to main

## Description

The `version` job in `.github/workflows/publish.yml` ignores `inputs.dry-run`: it commits the bumped versions and pushes them to `main`, and the next real publish run releases them.

This task needs a change under `.github/workflows/`. Skipping the push is not enough, because later jobs check out the version commit by SHA. TSK-017 edits the same job, so do not work on both at once. See RPT-021 for the simulation.

## Acceptance Criteria

- [x] A workflow_dispatch run with dry-run true pushes no commit and no tag
- [x] The dry run still simulates publishing the packages that have pending changesets, with their bumped versions
- [x] A run that is not a dry run still versions, pushes and publishes as before
- [x] docs/CI.md describes what a dry run does and does not do

## Notes

## Learnings

- LRN-036: changeset version needs installed dependencies and built packages in this repo
## Progress Log

- [2026-12-23] Created
- [2026-12-29] Started
- [2026-12-29] criterion 1 — evidence: node apps/integration-tests/scripts/test-publish-dry-run.mjs → all refs of the local origin unchanged after a dry run (failed before the fix: main moved); not dispatched on GitHub (2026-12-29)
- [2026-12-29] criterion 2 — evidence: node apps/integration-tests/scripts/test-publish-dry-run.mjs → only the package with a changeset gets pnpm publish --dry-run, at 1.1.0 (from 1.0.0) (2026-12-29)
- [2026-12-29] criterion 3 — evidence: node apps/integration-tests/scripts/test-publish-dry-run.mjs → manual and workflow_run releases push the version commit, publish and tag; same assertions passed on the workflow before the fix (2026-12-29)
- [2026-12-29] criterion 4 — evidence: pnpm validate:docs → exit 0; docs/CI.md has a Dry run section listing what it does and does not do (2026-12-29)
- [2026-12-29] Completed