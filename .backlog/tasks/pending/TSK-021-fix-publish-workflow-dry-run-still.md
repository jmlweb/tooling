---
id: TSK-021
title: Fix: Publish workflow dry-run still pushes the version commit to main
status: pending
priority: P3
tags: []
created: 2026-12-23
source: report/RPT-021
depends-on: []
---

# Fix: Publish workflow dry-run still pushes the version commit to main

## Description

The `version` job in `.github/workflows/publish.yml` ignores `inputs.dry-run`: it commits the bumped versions and pushes them to `main`, and the next real publish run releases them.

This task needs a change under `.github/workflows/`. Skipping the push is not enough, because later jobs check out the version commit by SHA. TSK-017 edits the same job, so do not work on both at once. See RPT-021 for the simulation.

## Acceptance Criteria

- [ ] A workflow_dispatch run with dry-run true pushes no commit and no tag
- [ ] The dry run still simulates publishing the packages that have pending changesets, with their bumped versions
- [ ] A run that is not a dry run still versions, pushes and publishes as before
- [ ] docs/CI.md describes what a dry run does and does not do

## Notes

## Learnings

## Progress Log

- [2026-12-23] Created