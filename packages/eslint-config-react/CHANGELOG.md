# @jmlweb/eslint-config-react

## 6.0.8

### Patch Changes

- 280a264: Fix the crash on every `.jsx` file. The naming convention used a selector that needs type information, which `.jsx` files do not have. `.jsx` files now use an untyped variant where any variable may be `PascalCase`; `.tsx` files are unchanged.

## 6.0.7

### Patch Changes

- bad8bb3: Allow `PascalCase` for non-exported function-typed variables in `.tsx`/`.jsx` files, so module-private components such as `const Item = () => <li />`, `memo(...)` and `forwardRef(...)` no longer fail `@typescript-eslint/naming-convention`. Non-function variables must still be `camelCase` or `UPPER_CASE`.

## 6.0.6

### Patch Changes

- Updated dependencies [e3dee51]
  - @jmlweb/eslint-config-base@3.0.5

## 6.0.5

### Patch Changes

- 7cf62b4: Accept `@stylistic/eslint-plugin` 6 as a peer dependency (`^5.0.0 || ^6.0.0`). The config only uses `jsx-pascal-case`, `jsx-self-closing-comp` and `jsx-curly-brace-presence`, which are unchanged in v6.

## 6.0.4

### Patch Changes

- 30a45bc: Condense the README and sync versions, peer dependencies, requirements and migration notes with the package.
- Updated dependencies [30a45bc]
  - @jmlweb/eslint-config-base@3.0.4

## 6.0.3

### Patch Changes

- 26b9116: Document the package's status: the Prettier and ESLint packages are in maintenance mode, with a link to the guide for migrating to Oxfmt and Oxlint. `@jmlweb/eslint-config-astro` explains how to pair it with Oxlint for `.astro` files.
- Updated dependencies [26b9116]
  - @jmlweb/eslint-config-base@3.0.3

## 6.0.2

### Patch Changes

- Updated dependencies [6083b87]
  - @jmlweb/eslint-config-base@3.0.2

## 6.0.1

### Patch Changes

- Updated dependencies [24e66ae]
  - @jmlweb/eslint-config-base@3.0.1

## 6.0.0

### Major Changes

- 098657a: Use `eslint-plugin-react-hooks`' `recommended` preset instead of two hand-picked hooks rules.

  - Enables the React Compiler rules (`purity`, `refs`, `immutability`, `set-state-in-effect`, `static-components`, ...), most of them as errors. They catch problems even without the React Compiler.
  - Hooks rules now apply to every file, so custom hooks in `.ts` files are checked too.
  - `@eslint-react`'s ports of these rules stay off, so each problem is reported once, as `react-hooks/*`.

  Lower individual rules to `warn` while migrating; see the README migration guide.

## 5.0.0

### Major Changes

- a116a8f: Replace the unmaintained `eslint-plugin-react` with `@eslint-react/eslint-plugin` and support ESLint 10.

  - React rules now come from `@eslint-react`'s `recommended-typescript` preset. Its ports of the hooks rules are turned off, so `eslint-plugin-react-hooks` stays the source of the hooks rules.
  - JSX style rules move to `@stylistic/eslint-plugin` (`jsx-pascal-case`, `jsx-self-closing-comp`, `jsx-curly-brace-presence`) and prop sorting to `eslint-plugin-perfectionist` (`sort-jsx-props`, same order as before).
  - New peer dependencies: `@eslint-react/eslint-plugin`, `@stylistic/eslint-plugin`, `eslint-plugin-perfectionist`. `eslint-plugin-react` is no longer needed.
  - `eslint` and `@eslint/js` peers now accept `^9.0.0 || ^10.0.0`.
  - Rules caught by TypeScript (duplicate props, undefined components, string refs, missing `render` return) are dropped; `jsx-boolean-value`, `jsx-fragments` and `no-unescaped-entities` are no longer enforced.

  See the README migration guide for the rule renames.

## 4.0.0

### Major Changes

- e2b1805: Require Node.js >= 22.12.0. Node.js 18 and 20 are end-of-life, and 22.12.0 is the first Node.js 22 release that can `require()` ES modules without a flag, which the CommonJS builds need to load ESM-only plugins.

### Minor Changes

- e2b1805: Widen peer dependency ranges to support the latest plugin majors: `eslint-plugin-simple-import-sort` 13 and 14, `eslint-plugin-n` 18 and `eslint-plugin-astro` 2 and 3.

### Patch Changes

- Updated dependencies [e2b1805]
- Updated dependencies [e2b1805]
  - @jmlweb/eslint-config-base@3.0.0

## 3.1.1

### Patch Changes

- 4e175ad: Build with tsdown via `@jmlweb/tsdown-config-base` instead of tsup. The published output is equivalent: same files, exports and type declarations.
- Updated dependencies [4e175ad]
  - @jmlweb/eslint-config-base@2.1.1

## 3.1.0

### Minor Changes

- 0a600dd: Support ESLint 10 and align the peer dependency ranges across the ESLint configs.
  - `@jmlweb/eslint-config-base-js`, `-base`, `-node` and `-astro`: `eslint` and `@eslint/js` peers are now `^9.0.0 || ^10.0.0`. ESLint 9 keeps working.
  - `@jmlweb/eslint-config-node`: `globals` peer is now `^15.0.0 || ^16.0.0 || ^17.0.0` (was `^15.0.0`).
  - `@jmlweb/eslint-config-node`, `-react` and `-astro`: `eslint-config-prettier` peer is now `^9.1.0 || ^10.0.0`, matching `-base` and `-base-js` (was `^9.1.0`).
  - `@jmlweb/eslint-config-react`: still ESLint 9 only. `eslint-plugin-react` 7.37.5 does not support ESLint 10, and its `settings.react.version: 'detect'` crashes on it. Only the `eslint-config-prettier` peer range changed.

### Patch Changes

- Updated dependencies [0a600dd]
  - @jmlweb/eslint-config-base@2.1.0

## 3.0.4

### Patch Changes

- Updated dependencies [438edae]
  - @jmlweb/eslint-config-base@2.0.10

## 3.0.3

### Patch Changes

- @jmlweb/eslint-config-base@2.0.9

## 3.0.2

### Patch Changes

- Updated dependencies [c1cbae0]
  - @jmlweb/eslint-config-base@2.0.8

## 3.0.1

### Patch Changes

- ecb3620: Update dev dependencies to latest stable versions
- Updated dependencies [ecb3620]
  - @jmlweb/eslint-config-base@2.0.7

## 3.0.0

### Major Changes

- b2e7aa5: Update to eslint-plugin-react-hooks v7 for React 19 support

## 2.0.7

### Patch Changes

- 0c32641: Update dependencies to latest stable versions
- Updated dependencies [0c32641]
  - @jmlweb/eslint-config-base@2.0.6

## 2.0.6

### Patch Changes

- 30f8ffb: Add "Why Use This?" sections to package READMEs explaining configuration philosophy and design decisions
- Updated dependencies [30f8ffb]
  - @jmlweb/eslint-config-base@2.0.5

## 2.0.5

### Patch Changes

- 4a9ece1: Update documentation to use pnpm commands instead of npm
- Updated dependencies [4a9ece1]
  - @jmlweb/eslint-config-base@2.0.4

## 2.0.4

### Patch Changes

- 6b73301: Add changelog section with link to CHANGELOG.md in package READMEs
- Updated dependencies [6b73301]
  - @jmlweb/eslint-config-base@2.0.3

## 2.0.3

### Patch Changes

- beae5ae: Add trailing newlines to source files for consistency.

## 2.0.2

### Patch Changes

- 21918eb: Standardize repository field format to object format across all packages and configure syncpack to preserve it.
- Updated dependencies [21918eb]
  - @jmlweb/eslint-config-base@2.0.2

## 2.0.1

### Patch Changes

- 2208f74: Standardize repository field format to object format across all packages and configure syncpack to preserve it.
- Updated dependencies [2208f74]
  - @jmlweb/eslint-config-base@2.0.1

## 2.0.0

### Patch Changes

- Updated dependencies [fb7ebe3]
  - @jmlweb/eslint-config-base@2.0.0
