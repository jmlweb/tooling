# @jmlweb/tsconfig-nextjs

## 3.0.0

### Major Changes

- 10550db: Ban enums in the compiler instead of the linter.

  `@jmlweb/tsconfig-base` sets `erasableSyntaxOnly: true`: TypeScript rejects enums, namespaces and constructor parameter properties. It needs TypeScript 5.8 or later. Set `erasableSyntaxOnly: false` to opt out.

  `@jmlweb/tsconfig-node`, `@jmlweb/tsconfig-react`, `@jmlweb/tsconfig-astro` and `@jmlweb/tsconfig-nextjs` extend it, so they get the same option and the same TypeScript requirement.

  `@jmlweb/oxlint-config-base` drops the `jmlweb/no-enum` rule and the `@jmlweb/oxlint-config-base/plugin` export. The bundled JS plugin resolved only through the package manager's hoisting, since consumers usually get this package as a transitive dependency. The config now has no JS plugins. Remove `jmlweb/no-enum` from your own overrides, and set `erasableSyntaxOnly` in `tsconfig.json` to keep the ban.

### Patch Changes

- Updated dependencies [10550db]
  - @jmlweb/tsconfig-react@3.0.0

## 2.0.2

### Patch Changes

- 3f5b313: Resolve the `@/*` path alias against the consumer's project root. The alias now maps to `${configDir}/*` instead of `./*`, which TypeScript resolved inside `node_modules/@jmlweb/tsconfig-nextjs/` and failed with TS2307. The `typescript` peer dependency now requires `>=5.5.0`, the first version that supports `${configDir}`.

## 2.0.1

### Patch Changes

- 30a45bc: Condense the README and sync versions, peer dependencies, requirements and migration notes with the package.

## 2.0.0

### Major Changes

- e2b1805: Require Node.js >= 22.12.0. Node.js 18 and 20 are end-of-life, and 22.12.0 is the first Node.js 22 release that can `require()` ES modules without a flag, which the CommonJS builds need to load ESM-only plugins.

### Patch Changes

- Updated dependencies [e2b1805]
  - @jmlweb/tsconfig-react@2.0.0

## 1.1.7

### Patch Changes

- 30f8ffb: Add "Why Use This?" sections to package READMEs explaining configuration philosophy and design decisions
- Updated dependencies [30f8ffb]
  - @jmlweb/tsconfig-react@1.0.6

## 1.1.6

### Patch Changes

- 4a9ece1: Update documentation to use pnpm commands instead of npm
- Updated dependencies [4a9ece1]
  - @jmlweb/tsconfig-react@1.0.5

## 1.1.5

### Patch Changes

- 6b73301: Add changelog section with link to CHANGELOG.md in package READMEs
- Updated dependencies [6b73301]
  - @jmlweb/tsconfig-react@1.0.4

## 1.1.4

### Patch Changes

- beae5ae: Add trailing newlines to source files for consistency.
- Updated dependencies [beae5ae]
  - @jmlweb/tsconfig-react@1.0.3

## 1.1.3

### Patch Changes

- Fix peer dependency version to match published @jmlweb/tsconfig-react version (1.0.1)

## 1.1.2

### Patch Changes

- 21918eb: Standardize repository field format to object format across all packages and configure syncpack to preserve it.
- Updated dependencies [21918eb]
  - @jmlweb/tsconfig-react@1.0.2

## 1.1.1

### Patch Changes

- 2208f74: Standardize repository field format to object format across all packages and configure syncpack to preserve it.
- Updated dependencies [2208f74]
  - @jmlweb/tsconfig-react@1.0.1

## 1.1.0

### Minor Changes

- 7f42508: Add new TypeScript configuration package for Next.js applications. Extends `@jmlweb/tsconfig-react` with Next.js-specific optimizations including incremental builds, Next.js TypeScript plugin, and pre-configured path aliases. Supports both App Router and Pages Router.
