---
id: TSK-022
title: Fix: validate:code-blocks fails on clean docs and its fix mode mislabels and de-indents fences
status: pending
priority: P4
tags: []
created: 2026-12-23
source: report/RPT-022
depends-on: []
---

# Fix: validate:code-blocks fails on clean docs and its fix mode mislabels and de-indents fences

## Description

The rule-based fallback in `scripts/validate-markdown-code-blocks.mjs` reports valid `typescript` and `bash` labels, so the documented command exits 1 on `main`. The fix mode then writes those wrong labels and drops the indentation of the fence (line 871).

See RPT-022 for the counts and an example. The run there had no `codellama:7b` model, so only the fallback was exercised.

## Acceptance Criteria

- [ ] pnpm validate:code-blocks exits 0 on the repository docs without the Ollama model installed
- [ ] A typescript block with no TypeScript-only syntax is not reported
- [ ] A bash block that starts with npx or with a comment is not reported
- [ ] The fix mode keeps the indentation of a fence inside a list item
- [ ] A block with a missing or clearly wrong label is still reported
- [ ] Automated tests cover these cases

## Notes

## Learnings

## Progress Log

- [2026-12-23] Created