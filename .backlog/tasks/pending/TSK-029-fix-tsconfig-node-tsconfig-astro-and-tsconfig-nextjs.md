---
id: TSK-029
title: Fix: tsconfig-node, tsconfig-astro and tsconfig-nextjs accept TypeScript versions that reject erasableSyntaxOnly
status: pending
priority: P4
tags: []
created: 2026-12-29
source: report/RPT-029
depends-on: []
---

# Fix: tsconfig-node, tsconfig-astro and tsconfig-nextjs accept TypeScript versions that reject erasableSyntaxOnly

## Description

`@jmlweb/tsconfig-base` sets `erasableSyntaxOnly`, which needs TypeScript 5.8. Three presets that extend it still accept older versions in their `typescript` peer range, so a project on 5.7 installs cleanly and then `tsc` fails with TS5023.

RPT-029 lists the files and lines, and the results on TypeScript 5.7.3 and 5.8.3.

## Acceptance Criteria

- [ ] The typescript peer range of tsconfig-node, tsconfig-astro and tsconfig-nextjs is >=5.8.0
- [ ] The TypeScript badge in the README of tsconfig-base, tsconfig-node, tsconfig-astro, tsconfig-nextjs and tsconfig-react says 5.8+
- [ ] The peer dependency section of the tsconfig-nextjs README says >=5.8.0
- [ ] The tracked docs site pages match the READMEs
- [ ] pnpm syncpack:check and pnpm validate:packages pass
- [ ] A changeset covers every changed package

## Notes

## Learnings

## Progress Log

- [2026-12-29] Created