---
id: TSK-026
title: Fix: eslint-config-astro silently skips every script block in .astro files
status: complete
priority: P3
tags: []
created: 2026-12-27
source: report/RPT-026
depends-on: []
completed: 2026-12-28
started: 2026-12-28
---

# Fix: eslint-config-astro silently skips every script block in .astro files

## Description

`eslint-plugin-astro` lints each `<script>` block as a virtual `*.astro/*.ts` file. The base config enables `projectService` for `**/*.ts`, the virtual file is not in any project, and the plugin drops the fatal parsing error. The block is never linted and ESLint exits 0.

`packages/eslint-config-astro/src/index.ts:20-23` already applies `disableTypeChecked` to `**/*.astro`. Extending it to `**/*.astro/*.ts` restored the expected errors in the reproduction. See RPT-026.

## Acceptance Criteria

- [ ] Linting an .astro file whose script block contains an explicit any, an enum and unsorted imports with @jmlweb/eslint-config-astro reports all three and exits 1
- [ ] A clean script block produces no messages, and linting it raises no project service parsing error
- [ ] Type-checked rules stay enabled for regular .ts and .tsx files
- [ ] A regression test covers script blocks and fails without the fix
- [ ] packages/eslint-config-astro/README.md states which rules apply to script blocks and that type-checked rules are off there
- [ ] A changeset is added for @jmlweb/eslint-config-astro

## Notes

## Learnings

## Progress Log

- [2026-12-27] Created
- [2026-12-28] Closed without a fix: the package is deprecated on npm and removed from the repository (2026-12-29), so the acceptance criteria no longer apply
- [2026-12-28] Completed