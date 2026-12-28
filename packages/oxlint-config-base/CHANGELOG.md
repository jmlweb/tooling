# @jmlweb/oxlint-config-base

## 0.2.0

### Minor Changes

- 10550db: Ban enums in the compiler instead of the linter.

  `@jmlweb/tsconfig-base` sets `erasableSyntaxOnly: true`: TypeScript rejects enums, namespaces and constructor parameter properties. It needs TypeScript 5.8 or later. Set `erasableSyntaxOnly: false` to opt out.

  `@jmlweb/tsconfig-node`, `@jmlweb/tsconfig-react`, `@jmlweb/tsconfig-astro` and `@jmlweb/tsconfig-nextjs` extend it, so they get the same option and the same TypeScript requirement.

  `@jmlweb/oxlint-config-base` drops the `jmlweb/no-enum` rule and the `@jmlweb/oxlint-config-base/plugin` export. The bundled JS plugin resolved only through the package manager's hoisting, since consumers usually get this package as a transitive dependency. The config now has no JS plugins. Remove `jmlweb/no-enum` from your own overrides, and set `erasableSyntaxOnly` in `tsconfig.json` to keep the ban.

## 0.1.2

### Patch Changes

- 30a45bc: Condense the README and sync versions, peer dependencies, requirements and migration notes with the package.

## 0.1.1

### Patch Changes

- 553899a: Publish from CI to validate npm trusted publishing. No code changes.

## 0.1.0

### Minor Changes

- 24e66ae: Add `@jmlweb/oxlint-config-base`, an Oxlint configuration that ports `@jmlweb/eslint-config-base-js` and `@jmlweb/eslint-config-base`. It enables ESLint `recommended` equivalents for all files and typescript-eslint's `recommended`, `strict-type-checked` and `stylistic-type-checked` rules for TypeScript files, keeps the existing conventions (no `any`, `type` over `interface`, named exports only, no parameter mutation) and bundles a `jmlweb/no-enum` JS plugin rule. `naming-convention` and import sorting are not included.
