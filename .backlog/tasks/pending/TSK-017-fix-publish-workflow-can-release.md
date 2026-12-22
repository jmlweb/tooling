---
id: TSK-017
title: Fix: Publish workflow can release a main commit that CI has not tested
status: pending
priority: P3
tags: []
created: 2026-12-21
source: report/RPT-017
depends-on: []
---

# Fix: Publish workflow can release a main commit that CI has not tested

## Description

`publish.yml` gates on the conclusion of a CI run but checks out whatever is at the head of `main`, so a commit that landed after that run can be published before its own CI finishes. Gate on the triggering event and on `workflow_run.head_sha` still being the head of `main`.

This task needs a change under `.github/workflows/`. See RPT-017 for the run timings and the suggested condition.

## Acceptance Criteria

- [ ] The version job in .github/workflows/publish.yml runs from workflow_run only when the triggering event is push and its conclusion is success
- [ ] A workflow_run release is skipped when github.event.workflow_run.head_sha is no longer the head of main
- [ ] workflow_dispatch, including dry-run, still works
- [ ] The comment on the Record release commit step describes which commit a workflow_run checkout resolves to
- [ ] docs/CI.md describes the release gate

## Notes

## Learnings

## Progress Log

- [2026-12-21] Created