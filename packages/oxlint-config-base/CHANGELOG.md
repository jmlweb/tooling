# @jmlweb/oxlint-config-base

## 0.3.1

### Patch Changes

- 1afe379: Lint `.cjs` files as CommonJS: `no-undef` no longer reports `require`, `module` and `exports` there. Node.js globals such as `__dirname` and `process` still need `env: { node: true }` in your own config.

## 0.3.0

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
