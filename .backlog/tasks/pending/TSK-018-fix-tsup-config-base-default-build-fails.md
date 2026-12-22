---
id: TSK-018
title: Fix: tsup-config-base default build fails under TypeScript 7 because dts needs the compiler API
status: pending
priority: P3
tags: []
created: 2026-12-21
source: report/RPT-018
depends-on: []
---

# Fix: tsup-config-base default build fails under TypeScript 7 because dts needs the compiler API

## Description

The presets default to `dts: true`, and tsup's rollup-plugin-dts cannot run on TypeScript 7, the current npm `latest`. The README Quick Start exits 1 there and the limit is undocumented.

Verify the `@typescript/typescript6` fallback named in the error before documenting it. If it does not work, document TypeScript 6 or `@jmlweb/tsdown-config-base` instead and make the integration case match. See RPT-018 for the reproduction.

## Acceptance Criteria

- [ ] packages/tsup-config-base/README.md states that declaration generation needs the TypeScript compiler API and gives a verified setup for TypeScript 7 projects
- [ ] The integration suite builds a tsup-config-base project with TypeScript 7 using that documented setup and finds the declaration files in dist
- [ ] The existing TypeScript 5.9 integration case still passes
- [ ] A changeset is added for @jmlweb/tsup-config-base

## Notes

## Learnings

## Progress Log

- [2026-12-21] Created