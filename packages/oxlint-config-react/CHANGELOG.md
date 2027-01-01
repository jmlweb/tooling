# @jmlweb/oxlint-config-react

## 0.2.1

### Patch Changes

- Updated dependencies [1afe379]
  - @jmlweb/oxlint-config-base@0.3.1

## 0.2.0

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

### Patch Changes

- Updated dependencies [90eba0e]
  - @jmlweb/oxlint-config-base@0.3.0

## 0.1.3

### Patch Changes

- Updated dependencies [10550db]
  - @jmlweb/oxlint-config-base@0.2.0

## 0.1.2

### Patch Changes

- 30a45bc: Condense the README and sync versions, peer dependencies, requirements and migration notes with the package.
- Updated dependencies [30a45bc]
  - @jmlweb/oxlint-config-base@0.1.2

## 0.1.1

### Patch Changes

- 553899a: Publish from CI to validate npm trusted publishing. No code changes.
- Updated dependencies [553899a]
  - @jmlweb/oxlint-config-base@0.1.1

## 0.1.0

### Minor Changes

- dff9089: Add `@jmlweb/oxlint-config-react`, an Oxlint configuration that extends `@jmlweb/oxlint-config-base` and ports `@jmlweb/eslint-config-react`. It runs `eslint-plugin-react-hooks`' `recommended` rules (React Compiler ones included) natively, `@eslint-react`'s `recommended-typescript` rules and `perfectionist/sort-jsx-props` as JS plugins, and the JSX style rules natively. Naming convention and the hooks `config`/`gating` rules are not ported.
