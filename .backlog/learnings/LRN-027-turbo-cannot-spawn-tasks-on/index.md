---
id: LRN-027
title: Turbo cannot spawn tasks on hustle host; run pnpm -r instead
status: active
tags: [turbo, tooling, ci]
task: TSK-015
created: 2026-12-11
---

On the hustle host, `pnpm turbo run ...` (and so pnpm validate/test/build) fails with 'unable to spawn child process: Exec format error (os error 8)' while the same package scripts run fine via pnpm directly. Workaround: run `pnpm -r --filter './packages/**' run build|lint|test` plus format:check, lint:root and syncpack:check individually. Config packages import each other's dist, so build all packages before format/lint.
