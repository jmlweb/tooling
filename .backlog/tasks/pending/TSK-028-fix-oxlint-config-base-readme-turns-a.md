---
id: TSK-028
title: Fix: oxlint-config-base README turns a TypeScript rule off with top-level rules, which has no effect
status: pending
priority: P3
tags: []
created: 2026-12-29
source: report/RPT-028
depends-on: []
---

# Fix: oxlint-config-base README turns a TypeScript rule off with top-level rules, which has no effect

## Description

The "Extending the Configuration" example in `packages/oxlint-config-base/README.md:171-173` uses a top-level `rules` entry for a rule that the base config sets inside its TypeScript override. The override wins, so the rule stays on.

RPT-028 has the reproduction on Oxlint 1.87.0 and 1.100.0, and the override that works. This is a documentation fix; the config itself does not need to change.

TSK-024 edits the same README, so do not work on both at once.

## Acceptance Criteria

- [ ] The README example turns typescript/no-non-null-assertion off in a way that works: linting a .ts file with a non-null assertion under that config reports nothing for the rule
- [ ] The README says where rules for TypeScript files must be changed and why a top-level entry does not work for them
- [ ] The tracked docs site page oxlint/base matches the README
- [ ] The other Oxlint config READMEs contain no top-level override of a rule that the base config sets in an override
- [ ] A regression test lints a .ts file with the documented override and passes
- [ ] A changeset is added for @jmlweb/oxlint-config-base

## Notes

## Learnings

## Progress Log

- [2026-12-29] Created