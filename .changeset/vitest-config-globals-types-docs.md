---
'@jmlweb/vitest-config': patch
---

Document adding `"types": ["vitest/globals"]` to `tsconfig.json` so `tsc --noEmit` type checks tests that use the globals enabled by `globals: true`. Without it, `tsc` fails with `Cannot find name 'describe'`.
