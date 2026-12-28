---
id: LRN-033
title: A failed tsup dts build leaves stale declaration files in dist
status: active
tags: [tsup, testing, integration]
task: TSK-018
created: 2026-12-27
---

tsup's `clean` skips `.d.ts`, `.d.cts` and `.d.mts` files when `dts` is on; the declaration step removes them only once it starts. If that step crashes (TypeScript 7 without the compiler API), `dist` keeps the old declarations next to fresh JavaScript. The exit code is still 1.

The integration suite reuses one temp project across packages, and the tsdown case writes the same file names just before the tsup one. Call `createTestEnvironment()` before asserting on tsup declarations.
