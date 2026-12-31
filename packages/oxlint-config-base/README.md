# @jmlweb/oxlint-config-base

[![npm version](https://img.shields.io/npm/v/@jmlweb/oxlint-config-base)](https://www.npmjs.com/package/@jmlweb/oxlint-config-base)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.12.0-339933.svg)](https://nodejs.org/)

> Base [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) configuration for JavaScript and TypeScript. Ports [`@jmlweb/eslint-config-base-js`](https://www.npmjs.com/package/@jmlweb/eslint-config-base-js) and [`@jmlweb/eslint-config-base`](https://www.npmjs.com/package/@jmlweb/eslint-config-base) to a linter that runs in milliseconds. Recommended linter.

## ✨ Features

- ⚡ **Fast**: Oxlint is written in Rust; type-aware rules run on the Go port of TypeScript
- 🔒 **Strict TypeScript**: typescript-eslint `recommended`, `strict-type-checked` and `stylistic-type-checked` rules
- 🟨 **JavaScript and TypeScript in one config**: ESLint `recommended` rules everywhere, TypeScript rules for `.ts`/`.tsx`/`.mts`/`.cts`
- 🎯 **Same conventions**: `type` over `interface`, no `any`, named exports only, no parameter mutation

## 📦 Installation

```bash
npm install --save-dev @jmlweb/oxlint-config-base oxlint oxlint-tsgolint
```

> `oxlint-tsgolint` is only needed for type-aware rules.

## 🚀 Quick Start

Create `oxlint.config.ts` in your project root:

```typescript
import baseConfig from '@jmlweb/oxlint-config-base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [baseConfig],
  options: {
    typeAware: true,
  },
});
```

> ⚠️ **Set `typeAware` in your own config.** Oxlint reads `options` only from the root config, not from configs loaded through `extends`. Without it, type-aware rules are skipped silently.

## 💡 Examples

### Before

```typescript
interface User {
  name: string;
}

export default function rename(user: User, data: any) {
  user.name = data.name;
  save(user);
}
```

### Errors Reported

```text
src/user.ts:5:1: error typescript(consistent-type-definitions): Use `type` instead of `interface`.
src/user.ts:9:8: error import(no-default-export): Prefer named exports
src/user.ts:9:50: error typescript(no-explicit-any): Unexpected `any`. Specify a different type.
src/user.ts:10:3: error eslint(no-param-reassign): Assignment to property of function parameter 'user'.
src/user.ts:10:15: error typescript(no-unsafe-assignment): Unsafe assignment of an any value.
src/user.ts:10:20: error typescript(no-unsafe-member-access): Unsafe member access .name on an `any` value.
src/user.ts:11:3: error typescript(no-floating-promises): Promises must be awaited, add void operator to ignore.
```

### After

```typescript
type User = {
  name: string;
};

export const rename = async (user: User, name: string): Promise<User> => {
  const renamed = { ...user, name };
  await save(renamed);
  return renamed;
};
```

## 📋 Configuration Details

**All files**: Oxlint's `correctness` category as `error`, plus Oxlint equivalents of ESLint's `recommended` rules.

**TypeScript files** (`**/*.{ts,tsx,mts,cts}`):

- typescript-eslint `recommended`, `strict` and `stylistic` rules
- typescript-eslint `strict-type-checked` and `stylistic-type-checked` rules (with `options.typeAware`)
- Core rules the TypeScript compiler already checks (such as `no-undef`) turned off

**CommonJS files** (`**/*.cjs`): `require`, `module` and `exports` are defined. Node.js globals such as `__dirname` and `process` are not; set `env: { node: true }` in your own config or use [`@jmlweb/oxlint-config-node`](../oxlint-config-node). `.js` and `.mjs` files are linted as ES modules, so `no-undef` reports `require` and `module` there.

### Key Rules

| Rule                                     | Level   | Description                           |
| ---------------------------------------- | ------- | ------------------------------------- |
| `typescript/no-explicit-any`             | `error` | No `any`                              |
| `typescript/consistent-type-imports`     | `error` | Inline `type` imports                 |
| `typescript/consistent-type-definitions` | `error` | `type` over `interface`               |
| `import/no-default-export`               | `error` | Named exports only                    |
| `eslint/no-param-reassign`               | `error` | No mutating parameters or their props |
| `eslint/no-unused-vars`                  | `error` | Names prefixed with `_` are allowed   |
| `eslint/no-var`, `eslint/prefer-const`   | `error` | `const` by default, never `var`       |
| `typescript/switch-exhaustiveness-check` | `error` | Every union member has a `case`       |
| `import/no-cycle`                        | `error` | No circular imports                   |
| `eslint/max-depth`                       | `error` | At most 4 nested blocks               |

`**/*.config.{ts,mts,cts}` files may use default exports, since tools require them.

### Size Limits

These are warnings: they appear in lint output and do not fail the run. Raise one to `error` in your own config once the project has no hits.

| Rule                            | Limit                       |
| ------------------------------- | --------------------------- |
| `eslint/max-lines`              | 500 lines per file          |
| `eslint/max-lines-per-function` | 150 lines per function      |
| `eslint/complexity`             | Cyclomatic complexity of 20 |
| `eslint/max-params`             | 5 parameters                |

Blank lines and comments do not count. Test files (`*.test.*`, `*.spec.*`, `test/`, `tests/`, `__tests__/`) are exempt from the two line limits.

### Template Literals

`typescript/restrict-template-expressions` allows strings and numbers. Booleans, `null`, `undefined`, `any` and objects still need an explicit conversion, except `Error`, `URL` and `URLSearchParams`, which the rule allows by default.

### Disable Comments

Oxlint reads `options` only from your own config, so this package cannot turn on the check for stale disable comments. Add it next to `typeAware`:

```typescript
options: {
  typeAware: true,
  reportUnusedDisableDirectives: 'error',
},
```

Enums are not banned here: Oxlint has no native rule for it. Set `erasableSyntaxOnly: true` in your `tsconfig.json` ([`@jmlweb/tsconfig-base`](../tsconfig-base) does), and the compiler rejects enums, namespaces and parameter properties.

### Differences from `@jmlweb/eslint-config-base`

- **No `naming-convention`**: needs typescript-eslint's parser, which Oxlint cannot run
- **No import sorting**: [`@jmlweb/oxfmt-config-base`](../oxfmt-config-base) sorts imports when formatting
- **No Prettier conflict rules**: this config enables no formatting rules
- **No enum ban**: `erasableSyntaxOnly` in `tsconfig.json` replaces it
- **No `no-unsafe-enum-assignment`**: not available in Oxlint

## 🎯 When to Use

- ✅ Fast linting for new JavaScript or TypeScript projects (recommended)
- ✅ Migrating from `@jmlweb/eslint-config-base` or `@jmlweb/eslint-config-base-js` (deprecated)
- ✅ Type-aware rules without typescript-eslint's runtime cost

**React**: use [`@jmlweb/oxlint-config-react`](../oxlint-config-react). **Node.js**: use [`@jmlweb/oxlint-config-node`](../oxlint-config-node). **Astro**: Oxlint lints only the `<script>` blocks of `.astro` files, not the templates. `@jmlweb/eslint-config-astro` is deprecated and has no replacement here.

## 🔧 Extending the Configuration

```typescript
import baseConfig from '@jmlweb/oxlint-config-base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [baseConfig],
  options: {
    typeAware: true,
  },
  env: {
    node: true,
  },
  ignorePatterns: ['generated/**'],
  rules: {
    'typescript/no-non-null-assertion': 'off',
  },
  overrides: [
    {
      files: ['**/*.test.ts'],
      rules: {
        'typescript/no-non-null-assertion': 'off',
      },
    },
  ],
});
```

### Keep `simple-import-sort`

To keep `eslint-plugin-simple-import-sort`'s order, set `sortImports: false` in your Oxfmt config and run the plugin through Oxlint:

```typescript
import baseConfig from '@jmlweb/oxlint-config-base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [baseConfig],
  jsPlugins: ['eslint-plugin-simple-import-sort'],
  rules: {
    'simple-import-sort/imports': 'error',
    'simple-import-sort/exports': 'error',
  },
});
```

## 📝 Usage with Scripts

```json
{
  "scripts": {
    "lint": "oxlint",
    "lint:fix": "oxlint --fix"
  }
}
```

```bash
npm run lint      # Lint all files
npm run lint:fix  # Fix auto-fixable problems
```

## 📋 Requirements

- **Node.js** >= 22.12.0
- **Oxlint** >= 1.87.0
- **TypeScript project** with a `tsconfig.json` (for type-aware rules)

## 📦 Peer Dependencies

- `oxlint` (>=1.87.0)
- `oxlint-tsgolint` (>=7.0.0, optional): enables type-aware rules

## 🔗 Related Packages

- [`@jmlweb/oxlint-config-react`](../oxlint-config-react) - Extends this config for React
- [`@jmlweb/oxlint-config-node`](../oxlint-config-node) - Extends this config for Node.js
- [`@jmlweb/oxfmt-config-base`](../oxfmt-config-base) - Oxfmt config, the formatter to pair with this linter
- [`@jmlweb/tsconfig-base`](../tsconfig-base) - TypeScript config for type-aware linting
- [`@jmlweb/eslint-config-base`](https://www.npmjs.com/package/@jmlweb/eslint-config-base) - ESLint equivalent (deprecated)
- [Migrate to Oxc](https://jmlweb.github.io/tooling/guides/migrate-to-oxc/) - Move a project from the `@jmlweb` Prettier/ESLint packages
- [Migrate from ESLint](https://oxc.rs/docs/guide/usage/linter/migrate-from-eslint.html) - Official guide

## 📄 License

MIT
