---
'@jmlweb/tsconfig-node': patch
---

Set `compilerOptions.types` to `["node"]` so Node.js globals and `node:` modules resolve under TypeScript 6, which defaults `types` to `[]`. Install `@types/node` alongside the preset.
