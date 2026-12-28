---
id: LRN-032
title: tsup dts on TypeScript 7 needs typescript aliased to @typescript/typescript6
status: active
tags: [typescript, tsup, dts]
task: TSK-018
created: 2026-12-27
---

The tsup 9.0.0 error suggests installing `@typescript/typescript6` next to `typescript` 7. That is not enough: only the bundled rollup-plugin-dts uses the fallback, and tsup itself calls `typescript` directly, so the build fails with `parseJsonConfigFileContent is not a function`.

Working setup: `typescript@npm:@typescript/typescript6@^6` plus `@typescript/native@npm:typescript@^7`. The compat package only exposes the `tsc6` bin, so `tsc` stays TypeScript 7. tsup 8 also needs `ignoreDeprecations: "6.0"` because it sets `baseUrl`.
