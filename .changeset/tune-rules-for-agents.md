---
'@jmlweb/oxlint-config-base': minor
'@jmlweb/oxlint-config-react': minor
'@jmlweb/oxlint-config-node': minor
'@jmlweb/tsconfig-base': minor
---

Tune the rules for code that agents write and people review.

`@jmlweb/oxlint-config-base`:

- New errors in TypeScript files: `eslint/no-var`, `eslint/prefer-const`, `eslint/prefer-rest-params` and `eslint/prefer-spread`. `@jmlweb/eslint-config-base` had them through typescript-eslint's presets; the port had left them out.
- New errors in all files: `import/no-cycle`, `eslint/max-depth` (4) and, with type information, `typescript/switch-exhaustiveness-check`.
- New warnings: `eslint/max-lines` (500), `eslint/max-lines-per-function` (150), `eslint/complexity` (20) and `eslint/max-params` (5). Test files are exempt from the two line limits.
- `typescript/restrict-template-expressions` allows numbers.
- `typescript/no-unnecessary-type-parameters` is removed.

`@jmlweb/oxlint-config-react` and `@jmlweb/oxlint-config-node` extend the base config, so they report the same new errors and warnings.

`@jmlweb/oxlint-config-react`: `perfectionist/sort-jsx-props` is removed, and with it the `eslint-plugin-perfectionist` peer dependency. JSX prop order is no longer enforced. Uninstall `eslint-plugin-perfectionist` if nothing else uses it, and remove any `perfectionist/*` entry from your own config.

`@jmlweb/tsconfig-base`: `noPropertyAccessFromIndexSignature` is removed. With type-aware linting, in Oxlint or ESLint, the `dot-notation` rule now reports bracket access on index signatures such as `process.env['HOME']`; `--fix` rewrites it.
