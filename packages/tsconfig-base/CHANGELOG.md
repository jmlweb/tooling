# @jmlweb/tsconfig-base

## 3.1.0

### Minor Changes

- 90eba0e: Tune the rules for code that agents write and people review.

  `@jmlweb/oxlint-config-base`:

  - New errors in TypeScript files: `eslint/no-var`, `eslint/prefer-const`, `eslint/prefer-rest-params` and `eslint/prefer-spread`. `@jmlweb/eslint-config-base` had them through typescript-eslint's presets; the port had left them out.
  - New errors in all files: `import/no-cycle`, `eslint/max-depth` (4) and, with type information, `typescript/switch-exhaustiveness-check`.
  - New warnings: `eslint/max-lines` (500), `eslint/max-lines-per-function` (150), `eslint/complexity` (20) and `eslint/max-params` (5). Test files are exempt from the two line limits.
  - `typescript/restrict-template-expressions` allows numbers.
  - `typescript/no-unnecessary-type-parameters` is removed.

  `@jmlweb/oxlint-config-react` and `@jmlweb/oxlint-config-node` extend the base config, so they report the same new errors and warnings.

  `@jmlweb/oxlint-config-react`: `perfectionist/sort-jsx-props` is removed, and with it the `eslint-plugin-perfectionist` peer dependency. JSX prop order is no longer enforced. Uninstall `eslint-plugin-perfectionist` if nothing else uses it, and remove any `perfectionist/*` entry from your own config.

  `@jmlweb/tsconfig-base`: `noPropertyAccessFromIndexSignature` is removed. With type-aware linting, in Oxlint or ESLint, the `dot-notation` rule now reports bracket access on index signatures such as `process.env['HOME']`; `--fix` rewrites it.

## 3.0.0

### Major Changes

- 10550db: Ban enums in the compiler instead of the linter.

  `@jmlweb/tsconfig-base` sets `erasableSyntaxOnly: true`: TypeScript rejects enums, namespaces and constructor parameter properties. It needs TypeScript 5.8 or later. Set `erasableSyntaxOnly: false` to opt out.

  `@jmlweb/tsconfig-node`, `@jmlweb/tsconfig-react`, `@jmlweb/tsconfig-astro` and `@jmlweb/tsconfig-nextjs` extend it, so they get the same option and the same TypeScript requirement.

  `@jmlweb/oxlint-config-base` drops the `jmlweb/no-enum` rule and the `@jmlweb/oxlint-config-base/plugin` export. The bundled JS plugin resolved only through the package manager's hoisting, since consumers usually get this package as a transitive dependency. The config now has no JS plugins. Remove `jmlweb/no-enum` from your own overrides, and set `erasableSyntaxOnly` in `tsconfig.json` to keep the ban.

## 2.0.1

### Patch Changes

- 30a45bc: Condense the README and sync versions, peer dependencies, requirements and migration notes with the package.

## 2.0.0

### Major Changes

- e2b1805: Require Node.js >= 22.12.0. Node.js 18 and 20 are end-of-life, and 22.12.0 is the first Node.js 22 release that can `require()` ES modules without a flag, which the CommonJS builds need to load ESM-only plugins.

## 1.0.5

### Patch Changes

- 30f8ffb: Add "Why Use This?" sections to package READMEs explaining configuration philosophy and design decisions

## 1.0.4

### Patch Changes

- 4a9ece1: Update documentation to use pnpm commands instead of npm

## 1.0.3

### Patch Changes

- 6b73301: Add changelog section with link to CHANGELOG.md in package READMEs

## 1.0.2

### Patch Changes

- 21918eb: Standardize repository field format to object format across all packages and configure syncpack to preserve it.

## 1.0.1

### Patch Changes

- 2208f74: Standardize repository field format to object format across all packages and configure syncpack to preserve it.
