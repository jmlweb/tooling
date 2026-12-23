---
id: TSK-017
title: Fix: Publish workflow can release a main commit that CI has not tested
status: complete
priority: P3
tags: []
created: 2026-12-21
source: report/RPT-017
depends-on: []
started: 2026-12-23
completed: 2026-12-23
---

# Fix: Publish workflow can release a main commit that CI has not tested

## Description

`publish.yml` gates on the conclusion of a CI run but checks out whatever is at the head of `main`, so a commit that landed after that run can be published before its own CI finishes. Gate on the triggering event and on `workflow_run.head_sha` still being the head of `main`.

This task needs a change under `.github/workflows/`. See RPT-017 for the run timings and the suggested condition.

## Acceptance Criteria

- [x] The version job in .github/workflows/publish.yml runs from workflow_run only when the triggering event is push and its conclusion is success
- [x] A workflow_run release is skipped when github.event.workflow_run.head_sha is no longer the head of main
- [x] workflow_dispatch, including dry-run, still works
- [x] The comment on the Record release commit step describes which commit a workflow_run checkout resolves to
- [x] docs/CI.md describes the release gate

## Notes

## Learnings

- LRN-030: workflow_run jobs check out the head of main, not the commit CI tested
## Progress Log

- [2026-12-21] Created
- [2026-12-23] Started
- [2026-12-23] criterion 1 — evidence: node apps/integration-tests/scripts/test-publish-workflow.mjs → push+success runs; failed, cancelled and pull_request CI runs skipped (condition on the gate job, which version needs) (2026-12-23)
- [2026-12-23] criterion 2 — evidence: node apps/integration-tests/scripts/test-publish-workflow.mjs → release=false once main moves past head_sha, version job skipped; same script against GitHub with main~1 → release=false (2026-12-23)
- [2026-12-23] criterion 3 — evidence: node apps/integration-tests/scripts/test-publish-workflow.mjs → manual run passes the gate condition and outputs release=true; dry-run input and publish steps unchanged; not dispatched live (2026-12-23)
- [2026-12-23] criterion 4 — evidence: git diff .github/workflows/publish.yml → comment names GITHUB_SHA, the head of main when the CI run completed; actionlint → exit 0 (2026-12-23)
- [2026-12-23] criterion 5 — evidence: pnpm validate:docs → exit 0; docs/CI.md has a Release gate section (2026-12-23)
- [2026-12-23] Completed