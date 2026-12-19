---
id: TSK-016
title: Fix: Oxlint React integration test crashes since TypeScript 7 became npm latest
status: pending
priority: P2
tags: []
created: 2026-12-19
source: report/RPT-016
depends-on: []
---

# Fix: Oxlint React integration test crashes since TypeScript 7 became npm latest

## Description

Pin TypeScript 6 for the Oxlint React case of the Oxc integration suite. pnpm auto-installs the `typescript` peer at npm `latest` (7.1.2 since 2026-12-17), and `@eslint-react/eslint-plugin` crashes under TypeScript 7 with `TypeError: Cannot read properties of undefined (reading 'Intrinsic')`, which fails the CI integration job.

See RPT-016 for the reproduction and the verification that TS 6 restores every expected rule. Base and node cases are unaffected.

## Acceptance Criteria

- [ ] The @jmlweb/oxlint-config-react case in apps/integration-tests/scripts/test-oxc.mjs pins typescript ~6.0.3, with a comment matching test-eslint.mjs
- [ ] The React case reports react-hooks(rules-of-hooks), react(purity), @eslint-react(web-api-no-leaked-timeout) and the perfectionist rule while typescript@7 is npm latest
- [ ] pnpm integration:test passes in CI

## Notes

## Learnings

## Progress Log

- [2026-12-19] Created