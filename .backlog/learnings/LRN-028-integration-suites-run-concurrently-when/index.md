---
id: LRN-028
title: Integration suites run concurrently when each process gets its own TMPDIR
status: active
tags: [testing, integration, tooling]
task: TSK-016
created: 2026-12-21
---

Every suite in apps/integration-tests/scripts works in `os.tmpdir()/jmlweb-integration-tests`, so two suites started side by side overwrite each other. Call `packPackages()` once (it wipes `packed/`), then run each exported suite function in its own process with a distinct `TMPDIR`. This also skips the `pnpm build` step of run-tests.mjs, which needs turbo and fails on the hustle host (LRN-024).
