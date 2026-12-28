---
id: TSK-018
title: Fix: tsup-config-base default build fails under TypeScript 7 because dts needs the compiler API
status: complete
priority: P3
tags: []
created: 2026-12-21
source: report/RPT-018
depends-on: []
started: 2026-12-27
completed: 2026-12-27
---

# Fix: tsup-config-base default build fails under TypeScript 7 because dts needs the compiler API

## Description

The presets default to `dts: true`, and tsup's rollup-plugin-dts cannot run on TypeScript 7, the current npm `latest`. The README Quick Start exits 1 there and the limit is undocumented.

Verify the `@typescript/typescript6` fallback named in the error before documenting it. If it does not work, document TypeScript 6 or `@jmlweb/tsdown-config-base` instead and make the integration case match. See RPT-018 for the reproduction.

## Acceptance Criteria

- [x] packages/tsup-config-base/README.md states that declaration generation needs the TypeScript compiler API and gives a verified setup for TypeScript 7 projects
- [x] The integration suite builds a tsup-config-base project with TypeScript 7 using that documented setup and finds the declaration files in dist
- [x] The existing TypeScript 5.9 integration case still passes
- [x] A changeset is added for @jmlweb/tsup-config-base

## Notes

## Learnings

- LRN-032: tsup dts on TypeScript 7 needs typescript aliased to @typescript/typescript6
- LRN-033: A failed tsup dts build leaves stale declaration files in dist

## Progress Log

- [2026-12-21] Created
- [2026-12-27] Started
- [2026-12-27] criterion 1 — evidence: README npm command run verbatim over a typescript 7 project, then npx tsc --version and npx tsup → Version 7.1.2, exit 0, index.d.ts and index.d.cts in dist (2026-12-27)
- [2026-12-27] criterion 2 — evidence: pnpm test (runs the integration suite) → tsup build emitted .js, .cjs, .d.ts and .d.cts with tsc 7; the same case failed with plain typescript ^7.1.2 (2026-12-27)
- [2026-12-27] criterion 3 — evidence: pnpm test → All tests passed for @jmlweb/tsup-config-base (typescript ^5.9.3, tsup ^8.5.1) (2026-12-27)
- [2026-12-27] criterion 4 — evidence: pnpm exec changeset status → @jmlweb/tsup-config-base listed for a patch bump (2026-12-27)
- [2026-12-27] Completed