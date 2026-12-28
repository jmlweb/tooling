---
'@jmlweb/tsconfig-base': major
'@jmlweb/tsconfig-node': major
'@jmlweb/tsconfig-react': major
'@jmlweb/tsconfig-astro': major
'@jmlweb/tsconfig-nextjs': major
'@jmlweb/oxlint-config-base': minor
---

Ban enums in the compiler instead of the linter.

`@jmlweb/tsconfig-base` sets `erasableSyntaxOnly: true`: TypeScript rejects enums, namespaces and constructor parameter properties. It needs TypeScript 5.8 or later. Set `erasableSyntaxOnly: false` to opt out.

`@jmlweb/tsconfig-node`, `@jmlweb/tsconfig-react`, `@jmlweb/tsconfig-astro` and `@jmlweb/tsconfig-nextjs` extend it, so they get the same option and the same TypeScript requirement.

`@jmlweb/oxlint-config-base` drops the `jmlweb/no-enum` rule and the `@jmlweb/oxlint-config-base/plugin` export. The bundled JS plugin resolved only through the package manager's hoisting, since consumers usually get this package as a transitive dependency. The config now has no JS plugins. Remove `jmlweb/no-enum` from your own overrides, and set `erasableSyntaxOnly` in `tsconfig.json` to keep the ban.
