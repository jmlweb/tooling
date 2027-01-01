---
'@jmlweb/oxlint-config-base': patch
---

Lint `.cjs` files as CommonJS: `no-undef` no longer reports `require`, `module` and `exports` there. Node.js globals such as `__dirname` and `process` still need `env: { node: true }` in your own config.
