---
'@jmlweb/tsup-config-base': patch
---

Document that declaration generation needs the TypeScript compiler API, which TypeScript 7 does not ship, and add a verified setup for TypeScript 7 projects: `typescript` aliased to `@typescript/typescript6`, with TypeScript 7 installed under another name.
