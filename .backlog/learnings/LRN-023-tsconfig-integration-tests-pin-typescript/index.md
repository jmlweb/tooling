---
id: LRN-023
title: tsconfig integration tests pin TypeScript 5, masking TS 6 types bugs
status: active
tags: [typescript, tsconfig, testing]
task: TSK-012
created: 2026-12-01
---

apps/integration-tests/scripts/test-tsconfig.mjs installs typescript ^5.9.3 for every tsconfig package, and TS 5 still auto-includes all @types/* packages. A preset missing "types": ["node"] therefore passes there but fails for consumers on TypeScript 6 (default types: []) with TS2591/TS2584. Any check about types resolution must install typescript ^6 explicitly, as the tsconfig-node Quick Start test now does. Also: a fresh clone needs packages built before oxfmt/oxlint run, because oxfmt.config.ts imports @jmlweb/oxfmt-config-base/dist.
