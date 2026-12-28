---
id: LRN-034
title: Changesets rejects a changeset that mixes ignored and released packages
status: active
tags: [changesets, release, ci]
task: TSK-027
created: 2026-12-28
---

## Context

A changeset listed `@jmlweb/tsconfig-internal` (private, so ignored by Changesets) next to two published packages. CI passed on the pull request. The publish workflow then failed in `changeset version` with `Found mixed changeset` and released nothing.

## Insight

`changeset version` refuses a changeset that contains both ignored and non-ignored packages. `changeset status --since=HEAD` does not report it. Dependents of a package with a major bump only get a patch, even when they re-export the breaking behavior, as the `tsconfig-*` packages that extend `tsconfig-base` do.

## Application

Put private packages in their own changeset. When a base config changes in a breaking way, list every package that extends it with a major bump. Run `pnpm exec changeset version` in a throwaway checkout to check a changeset before merging.
