---
id: TSK-023
title: Fix: createTsupCliConfig emits a CLI that is a syntax error when the source already has a shebang
status: complete
priority: P3
tags: []
created: 2026-12-25
source: report/RPT-023
depends-on: []
completed: 2026-12-28
started: 2026-12-28
---

# Fix: createTsupCliConfig emits a CLI that is a syntax error when the source already has a shebang

## Description

The CLI preset adds its shebang banner even when the entry source already starts with one (`packages/tsup-config-base/src/index.ts:322` and `:369`). The build succeeds, but the output has two shebang lines and Node.js rejects it with a `SyntaxError`.

Match the behaviour of `@jmlweb/tsdown-config-base`, which keeps the source's own shebang. Its detector is a Rolldown plugin, so tsup needs its own implementation. See RPT-023 for the reproduction. TSK-018 changes the same package and README.

## Acceptance Criteria

- [ ] Building an entry whose source starts with a shebang using createTsupCliConfig() gives an output with exactly one shebang line that Node.js runs
- [ ] The same holds for an entry named in a selective shebang
- [ ] An entry whose source has no shebang still gets one
- [ ] A regression test in packages/tsup-config-base/test covers these cases and fails without the fix
- [ ] packages/tsup-config-base/README.md states what happens when the source already has a shebang
- [ ] A changeset is added for @jmlweb/tsup-config-base

## Notes

## Learnings

## Progress Log

- [2026-12-25] Created
- [2026-12-28] Closed without a fix: the package is deprecated on npm and removed from the repository (2026-12-29), so the acceptance criteria no longer apply
- [2026-12-28] Completed