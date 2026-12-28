---
'@jmlweb/tsconfig-base': major
'@jmlweb/oxlint-config-base': minor
'@jmlweb/tsconfig-internal': patch
---

Ban enums in the compiler instead of the linter.

`@jmlweb/tsconfig-base` sets `erasableSyntaxOnly: true`: TypeScript rejects enums, namespaces and constructor parameter properties. It needs TypeScript 5.8 or later. Set `erasableSyntaxOnly: false` to opt out.

`@jmlweb/oxlint-config-base` drops the `jmlweb/no-enum` rule and the `@jmlweb/oxlint-config-base/plugin` export. The bundled JS plugin failed to load in projects that did not install this package directly (`Cannot find module '@jmlweb/oxlint-config-base/plugin'`). Remove `jmlweb/no-enum` from your own overrides, and set `erasableSyntaxOnly` in `tsconfig.json` to keep the ban.
