---
id: TSK-025
title: Fix: pnpm audit reports three high advisories in domutils and parse5 that Dependabot could not fix
status: pending
priority: P3
tags: []
created: 2026-12-25
source: report/RPT-025
depends-on: []
---

# Fix: pnpm audit reports three high advisories in domutils and parse5 that Dependabot could not fix

## Description

`domutils@3.2.2` and `parse5@7.3.0` reach the lockfile through Astro and the docs plugins. Dependabot failed to update `domutils`, so the fix has to be made by hand in `pnpm-workspace.yaml` and the lockfile.

RPT-025 lists the advisories and two overrides that cleared them in a scratch clone, where the packages and the docs site still built. Prefer a plain lockfile update for `parse5` if updating `hast-util-from-html` is enough.

## Acceptance Criteria

- [ ] pnpm audit reports no high or critical advisory
- [ ] No advisory is added to the audit ignore list for domutils or parse5
- [ ] All packages build and the docs site builds with the updated lockfile
- [ ] The integration suites pass
- [ ] Any override added to pnpm-workspace.yaml has a comment that says when it can be removed

## Notes

## Learnings

## Progress Log

- [2026-12-25] Created