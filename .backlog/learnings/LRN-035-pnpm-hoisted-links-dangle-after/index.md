---
id: LRN-035
title: pnpm hoisted links dangle after an install from a deleted git worktree
status: active
tags: [pnpm, oxlint, worktree]
task: TSK-027
created: 2026-12-28
---

## Context

Oxlint in a consumer project failed with `Failed to load JS plugin: @jmlweb/oxlint-config-base/plugin - Cannot find module`. It looked like a packaging bug in the config. The consumer's CI, on a clean install, passed.

## Insight

The links in `node_modules/.pnpm/node_modules` pointed into `.claude/worktrees/<agent>`, a worktree that had been deleted. Oxlint resolves JS plugin specifiers of an extended config through those hoisted links, so every plugin of a transitive config broke.

## Application

Before blaming a published package for a `Cannot find module` error, run `readlink` on the hoisted link and compare with a clean install or CI. Reinstall to repair.
