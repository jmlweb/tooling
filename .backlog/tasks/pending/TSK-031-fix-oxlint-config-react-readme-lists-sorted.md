---
id: TSK-031
title: Fix: oxlint-config-react README lists sorted JSX props as a feature, but no rule enforces it
status: pending
priority: P4
tags: []
created: 2026-12-31
source: report/RPT-031
depends-on: []
---

# Fix: oxlint-config-react README lists sorted JSX props as a feature, but no rule enforces it

## Description

`packages/oxlint-config-react/README.md:13` promises sorted JSX props. The rule was removed from the package, and line 97 of the same README says that prop order is not enforced.

This is a documentation fix; see RPT-031. TSK-028 also checks this README, so do not work on both at once.

## Acceptance Criteria

- [ ] The Features list of the oxlint-config-react README no longer mentions sorted JSX props
- [ ] The tracked docs site page oxlint/react matches the README
- [ ] A changeset is added for @jmlweb/oxlint-config-react

## Notes

## Learnings

## Progress Log

- [2026-12-31] Created