---
id: TSK-032
title: Fix: tsconfig READMEs document peer ranges of ^2.0.0 while the packages require ^3
status: pending
priority: P4
tags: []
created: 2026-12-31
source: report/RPT-032
depends-on: []
---

# Fix: tsconfig READMEs document peer ranges of ^2.0.0 while the packages require ^3

## Description

Four tsconfig READMEs say the peer config is `^2.0.0`. The packages declare `workspace:^`, which packs to `^3.x`, so installing the documented range fails with ERESOLVE.

RPT-032 lists the lines and the packed ranges. TSK-029 edits the same section of the tsconfig-nextjs README, so do not work on both at once.

## Acceptance Criteria

- [ ] The Peer Dependencies sections of the tsconfig-node, tsconfig-astro, tsconfig-react and tsconfig-nextjs READMEs name no @jmlweb range that differs from the packed package.json
- [ ] The ^2.0.0 in the 1.x to 2.0.0 migration sections is unchanged
- [ ] The tracked docs site pages match the READMEs
- [ ] A changeset covers every changed package

## Notes

## Learnings

## Progress Log

- [2026-12-31] Created