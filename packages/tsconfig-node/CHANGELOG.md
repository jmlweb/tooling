# @jmlweb/tsconfig-node

## 2.0.2

### Patch Changes

- 8ed526f: Set `compilerOptions.types` to `["node"]` so Node.js globals and `node:` modules resolve under TypeScript 6, which defaults `types` to `[]`. Install `@types/node` alongside the preset.

## 2.0.1

### Patch Changes

- 30a45bc: Condense the README and sync versions, peer dependencies, requirements and migration notes with the package.

## 2.0.0

### Major Changes

- e2b1805: Require Node.js >= 22.12.0. Node.js 18 and 20 are end-of-life, and 22.12.0 is the first Node.js 22 release that can `require()` ES modules without a flag, which the CommonJS builds need to load ESM-only plugins.

### Patch Changes

- Updated dependencies [e2b1805]
  - @jmlweb/tsconfig-base@2.0.0

## 1.0.6

### Patch Changes

- 30f8ffb: Add "Why Use This?" sections to package READMEs explaining configuration philosophy and design decisions
- Updated dependencies [30f8ffb]
  - @jmlweb/tsconfig-base@1.0.5

## 1.0.5

### Patch Changes

- 4a9ece1: Update documentation to use pnpm commands instead of npm
- Updated dependencies [4a9ece1]
  - @jmlweb/tsconfig-base@1.0.4

## 1.0.4

### Patch Changes

- 6b73301: Add changelog section with link to CHANGELOG.md in package READMEs
- Updated dependencies [6b73301]
  - @jmlweb/tsconfig-base@1.0.3

## 1.0.3

### Patch Changes

- beae5ae: Add trailing newlines to source files for consistency.

## 1.0.2

### Patch Changes

- 21918eb: Standardize repository field format to object format across all packages and configure syncpack to preserve it.
- Updated dependencies [21918eb]
  - @jmlweb/tsconfig-base@1.0.2

## 1.0.1

### Patch Changes

- 2208f74: Standardize repository field format to object format across all packages and configure syncpack to preserve it.
- Updated dependencies [2208f74]
  - @jmlweb/tsconfig-base@1.0.1
