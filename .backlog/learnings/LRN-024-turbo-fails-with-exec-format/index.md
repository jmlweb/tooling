---
id: LRN-024
title: turbo fails with 'Exec format error (os error 8)' on the hustle host; run tasks with pnpm -r instead
status: active
tags: [turbo, ci, tooling]
task: TSK-013
created: 2026-12-03
---

In jmlweb/tooling on the hustle mini PC, `pnpm build`/`pnpm test`/`pnpm validate` (all via turbo 2.11.13) fail with "unable to spawn child process: Exec format error (os error 8)" for some tasks, while the same scripts run directly (`pnpm -r run build`, `pnpm -r run test`) pass. apps/integration-tests also calls turbo internally and hits the same error. Workaround for local verification: `pnpm -r run build|lint|format:check|test` plus `pnpm lint:root`, `pnpm format:check`, `pnpm syncpack:check`. Separately, apps/example-react-typescript-app tests fail on main with "React.act is not a function" (pre-existing, unrelated).
