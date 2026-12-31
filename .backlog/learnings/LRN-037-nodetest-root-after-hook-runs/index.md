---
id: LRN-037
title: node:test root after hook runs between top-level awaited tests
status: active
tags: [testing, node-test]
task: TSK-024
created: 2026-12-31
---

In a `node --test` file that uses `await test(...)` at the top level, a root-level `after()` hook can run once the first tests settle, before later awaited tests start. A shared temp directory removed there made a later test fail with ENOENT in under 1 ms. Clean up shared fixtures in `process.on('exit', ...)`, or wrap the tests in one `describe`.
