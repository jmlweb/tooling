---
id: LRN-036
title: changeset version needs installed dependencies and built packages in this repo
status: active
tags: [changesets, ci, publish, release]
task: TSK-021
created: 2026-12-29
---

`changeset version` (Changesets 3) formats the changelogs it writes with `pnpm exec oxfmt`. In a checkout without installed dependencies it exits 1 after it has already changed the package files. The root `oxfmt.config.ts` imports `@jmlweb/oxfmt-config-base`, a workspace package that resolves to `dist`, so it also needs `pnpm build` first.

A job that needs bumped versions should therefore receive them (commit or patch artifact) instead of running `changeset version` again. The dry run of `publish.yml` passes a patch.

In a shallow clone, Changesets also runs `git fetch --deepen=50` until it finds the commit that added each changeset. If `origin` is itself a shallow local clone, that loop never ends.
