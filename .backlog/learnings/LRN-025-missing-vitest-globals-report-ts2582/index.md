---
id: LRN-025
title: Missing vitest globals report TS2582 on TypeScript 5.9 but TS2593 on TypeScript 6
status: active
tags: [vitest, typescript, docs]
task: TSK-014
created: 2026-12-07
---

A globals-style test (describe/it without imports) type-checked by tsc without "types": ["vitest/globals"] fails with error TS2582 on TypeScript 5.9.3 and TS2593 on TypeScript 6.0.3; both messages contain "Cannot find name 'describe'". Docs and tests should match on that message, not on the error code. The integration tests in apps/integration-tests still install typescript ^5.9.3. To run one integration suite without turbo (broken on the hustle host, see LRN-024), build packages with `pnpm -r --filter './packages/*' run build`, then import packPackages/createTestEnvironment from apps/integration-tests/scripts/utils.mjs and call the single test function from a script run with cwd apps/integration-tests.
