# @jmlweb/tsconfig-base

[![npm version](https://img.shields.io/npm/v/@jmlweb/tsconfig-base)](https://www.npmjs.com/package/@jmlweb/tsconfig-base)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.12.0-339933.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0%2B-3178C6.svg)](https://www.typescriptlang.org/)

> Strict base TypeScript configuration with modern defaults. No `include`/`exclude` patterns, so you control what gets compiled.

## ✨ Features

- 🔒 **Strict Mode**: `strict` plus extra safety flags
- 🚀 **Modern Defaults**: ES2022 target with NodeNext modules
- 🎯 **Flexible**: no file patterns imposed
- 🗺️ **Source Maps**: source and declaration maps enabled

## 📦 Installation

```bash
npm install --save-dev @jmlweb/tsconfig-base typescript
```

## 🚀 Quick Start

```json
{
  "extends": "@jmlweb/tsconfig-base",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

## 💡 Examples

### Library with declarations in a monorepo

```json
{
  "extends": "@jmlweb/tsconfig-base",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src",
    "composite": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "**/*.test.ts"]
}
```

### Relaxing options

```json
{
  "extends": "@jmlweb/tsconfig-base",
  "compilerOptions": {
    "target": "ES2020",
    "noUncheckedIndexedAccess": false
  },
  "include": ["src/**/*"]
}
```

## 📋 Configuration Details

| Option                               | Value      | Description                                   |
| ------------------------------------ | ---------- | --------------------------------------------- |
| `strict`                             | `true`     | All strict type checking options              |
| `target`                             | `ES2022`   | Modern JavaScript output                      |
| `module`                             | `NodeNext` | Node.js ESM/CJS module system                 |
| `moduleResolution`                   | `NodeNext` | Node.js module resolution                     |
| `esModuleInterop`                    | `true`     | CommonJS/ESM interoperability                 |
| `skipLibCheck`                       | `true`     | Skip type checking of declaration files       |
| `forceConsistentCasingInFileNames`   | `true`     | Enforce consistent file name casing           |
| `declaration`                        | `true`     | Generate `.d.ts` files                        |
| `declarationMap`                     | `true`     | Generate maps for `.d.ts` files               |
| `sourceMap`                          | `true`     | Generate source maps                          |
| `noUncheckedIndexedAccess`           | `true`     | Add `undefined` to index signature access     |
| `noImplicitOverride`                 | `true`     | Require the `override` keyword                |
| `noPropertyAccessFromIndexSignature` | `true`     | Require bracket notation for index signatures |
| `exactOptionalPropertyTypes`         | `true`     | Differentiate `undefined` from optional       |
| `noFallthroughCasesInSwitch`         | `true`     | Report fallthrough cases in `switch`          |
| `isolatedModules`                    | `true`     | Ensure transpiler compatibility               |
| `verbatimModuleSyntax`               | `true`     | Enforce explicit type imports/exports         |
| `erasableSyntaxOnly`                 | `true`     | No enums, namespaces or parameter properties  |
| `resolveJsonModule`                  | `true`     | Allow importing JSON files                    |

You must set `include`, `exclude` and (recommended) `outDir`/`rootDir` yourself.

### Common issues

- **"Relative import paths need explicit file extensions"**: `NodeNext` requires `.js` extensions in relative imports (`import { foo } from './bar.js'`), or switch to bundler resolution (see below).
- **`module`/`moduleResolution` mismatch**: override both together.
- **"This syntax is not allowed when 'erasableSyntaxOnly' is enabled"**: replace enums with `as const` objects, namespaces with modules and constructor parameter properties with explicit fields. Set `erasableSyntaxOnly: false` to opt out.
- **`T | undefined` on `obj[key]`**: caused by `noUncheckedIndexedAccess`; use `?.` or an explicit check.

## 🎯 When to Use

- ✅ Strict TypeScript for Node.js libraries and services
- ✅ A foundation for framework-specific configs
- ✅ Projects that want full control over file patterns

Not for the browser or JSX: use [`@jmlweb/tsconfig-react`](../tsconfig-react). Not for Node.js without DOM types in a bundler-free setup: use [`@jmlweb/tsconfig-node`](../tsconfig-node).

## 🔧 Extending the Configuration

Bundler-based resolution (ESM):

```json
{
  "extends": "@jmlweb/tsconfig-base",
  "compilerOptions": {
    "module": "ESNext",
    "moduleResolution": "bundler"
  }
}
```

CommonJS:

```json
{
  "extends": "@jmlweb/tsconfig-base",
  "compilerOptions": {
    "module": "CommonJS",
    "moduleResolution": "node"
  }
}
```

## 📝 Usage with Scripts

```json
{
  "scripts": {
    "build": "tsc",
    "typecheck": "tsc --noEmit"
  }
}
```

```bash
npm run typecheck
```

## 📋 Requirements

- **Node.js** >= 22.12.0
- **TypeScript** >= 5.8.0 (required for `erasableSyntaxOnly`)

## 📦 Peer Dependencies

None declared. Install `typescript` (>= 5.8.0) in your project.

## 🔗 Related Packages

- [`@jmlweb/tsconfig-node`](../tsconfig-node) - extends this config for Node.js and CLIs
- [`@jmlweb/tsconfig-react`](../tsconfig-react) - extends this config for React
- [`@jmlweb/tsconfig-astro`](../tsconfig-astro) - extends this config for Astro
- [`@jmlweb/oxlint-config-base`](../oxlint-config-base) - Oxlint configuration for TypeScript projects (recommended)
- [`@jmlweb/oxfmt-config-base`](../oxfmt-config-base) - Oxfmt configuration (recommended)

## 🔄 Migration Guide

### 1.x → 2.0.0

**Breaking:** Node.js `>=22.12.0` is now required (Node.js 18 and 20 are end-of-life).

1. Upgrade Node.js to 22.12.0 or later.
2. Update the package: `npm install --save-dev @jmlweb/tsconfig-base@^2.0.0`.

The `compilerOptions` are unchanged. See the [Changelog](./CHANGELOG.md).

## 📄 License

MIT
