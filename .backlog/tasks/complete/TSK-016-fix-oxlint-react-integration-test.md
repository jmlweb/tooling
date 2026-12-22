---
id: TSK-016
title: Fix: Oxlint React integration test crashes since TypeScript 7 became npm latest
status: complete
priority: P2
tags: []
created: 2026-12-19
source: report/RPT-016
depends-on: []
started: 2026-12-21
completed: 2026-12-21
---

# Fix: Oxlint React integration test crashes since TypeScript 7 became npm latest

## Description

Pin TypeScript 6 for the Oxlint React case of the Oxc integration suite. pnpm auto-installs the `typescript` peer at npm `latest` (7.1.2 since 2026-12-17), and `@eslint-react/eslint-plugin` crashes under TypeScript 7 with `TypeError: Cannot read properties of undefined (reading 'Intrinsic')`, which fails the CI integration job.

See RPT-016 for the reproduction and the verification that TS 6 restores every expected rule. Base and node cases are unaffected.

## Acceptance Criteria

- [x] The @jmlweb/oxlint-config-react case in apps/integration-tests/scripts/test-oxc.mjs pins typescript ~6.0.3, with a comment matching test-eslint.mjs
- [x] The React case reports react-hooks(rules-of-hooks), react(purity), @eslint-react(web-api-no-leaked-timeout) and the perfectionist rule while typescript@7 is npm latest
- [x] pnpm integration:test passes in CI

## Notes

## Learnings

- LRN-028: Integration suites run concurrently when each process gets its own TMPDIR
- LRN-029: Oxc integration error 'Unexpected token F ... is not valid JSON' means the Oxlint config failed to load
## Progress Log

- [2026-12-19] Created
- [2026-12-21] Started
- [2026-12-21] criterion 1 — evidence: rg -B1 "typescript: '~6.0.3'" apps/integration-tests/scripts/test-oxc.mjs → pin and comment present in the React case, identical to test-eslint.mjs; landed on main in 8032206 (#322) (2026-12-21)
- [2026-12-21] criterion 2 — evidence: npm view typescript dist-tags.latest → 7.1.2; testOxcConfigs on packed packages → React case reports all four expected rules; same suite without the pin → fails with TypeError reading 'Intrinsic' (2026-12-21)
- [2026-12-21] criterion 3 — evidence: gh run view 50785870001 (main, 393d4f9) → Integration Tests job success, log ends with 'All integration tests passed!' (2026-12-21)
- [2026-12-21] Completed