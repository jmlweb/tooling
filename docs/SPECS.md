# SPECS

## INTRODUCTION

This project is a monorepo built with Turborepo to centralize and share personal configuration packages for development tools. The goal is to maintain consistent code formatting, linting, and TypeScript configuration across multiple projects by publishing reusable configuration packages.

By centralizing these configurations, we can:

- Ensure consistency across all projects
- Make updates in one place and propagate them easily
- Share best practices and standards
- Reduce boilerplate configuration in individual projects

The monorepo uses Turborepo for efficient build orchestration and task management across packages.

## OBJECTIVES

The main objectives of this project are:

1. **Centralize Configuration**: Create a single source of truth for development tool configurations
2. **Reusability**: Enable easy reuse of configurations across multiple projects
3. **Maintainability**: Simplify updates and maintenance of shared configurations
4. **Consistency**: Ensure uniform code style and tooling across all projects
5. **Publishing**: Make configurations available as npm packages for easy installation

## PACKAGES

All packages live in `packages/`. The ESLint, Prettier, Jest, Vite, tsup and commitlint packages are deprecated on npm and removed from this repository; the root [`README.md`](../README.md#deprecated-packages) lists their replacements. To move a project off them, see [Migrate to Oxc](../apps/docs/src/content/docs/guides/migrate-to-oxc.mdx).

### `@jmlweb/oxfmt-config-base`

Base [Oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) configuration with the same options as `@jmlweb/prettier-config-base`, plus the settings that make Oxfmt match Prettier's output:

- `printWidth: 80` - Prettier's default (Oxfmt defaults to 100)
- `sortPackageJson: false` - Prettier does not sort `package.json`; syncpack owns that order
- `sortImports` with `eslint-plugin-perfectionist`'s default groups (Oxfmt already shares its other `sort-imports` defaults)

Recommended formatter for new projects. Tailwind class sorting is a built-in Oxfmt option (`sortTailwindcss`), so no Tailwind variant package is needed. The Prettier packages stay maintained for existing projects and for setups that need Prettier plugins.

### `@jmlweb/oxlint-config-base`

Base [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) configuration for JavaScript and TypeScript, porting `@jmlweb/eslint-config-base-js` and `@jmlweb/eslint-config-base`:

- Oxlint `correctness` category and ESLint `recommended` equivalents for all files
- typescript-eslint `recommended`, `strict(-type-checked)` and `stylistic(-type-checked)` rules for TypeScript files; type-aware rules run when the consumer sets `options.typeAware`
- Same conventions: no `any`, `type` over `interface`, inline type imports, named exports only, no parameter mutation
- Review limits: `import/no-cycle`, `max-depth` 4 and `switch-exhaustiveness-check` as errors; `max-lines` 500, `max-lines-per-function` 150, `complexity` 20 and `max-params` 5 as warnings
- No enum ban and no JS plugins: `erasableSyntaxOnly` in `@jmlweb/tsconfig-base` rejects enums at compile time

Not ported: `@typescript-eslint/naming-convention` (needs typescript-eslint's parser) and import sorting (handled by `@jmlweb/oxfmt-config-base`'s Perfectionist-style `sortImports`, or `eslint-plugin-simple-import-sort` as an Oxlint JS plugin). Recommended linter. Oxlint lints only the script blocks of `.astro` files, not the templates.

### `@jmlweb/oxlint-config-react`

Extends `@jmlweb/oxlint-config-base` for React, porting `@jmlweb/eslint-config-react`:

- `eslint-plugin-react-hooks` `recommended` rules, React Compiler ones included, as Oxlint's native `react/*` rules for all files (no `eslint-plugin-react-hooks` needed)
- `@eslint-react` `recommended-typescript` rules as an Oxlint JS plugin, derived from its presets, without its hooks ports
- For JSX files: stricter `@eslint-react` rules, native `jsx-pascal-case`, `self-closing-comp` and `jsx-curly-brace-presence`

Not ported: naming convention (as in the base package) and the hooks `config`/`gating` rules (React Compiler option checks).

### `@jmlweb/oxlint-config-node`

Extends `@jmlweb/oxlint-config-base` for Node.js, porting `@jmlweb/eslint-config-node`:

- `eslint-plugin-n` `flat/recommended` rules plus the same best-practice rules, as an Oxlint JS plugin derived from its preset; the rules Oxlint implements natively (`no-exports-assign`, `no-new-require`, `no-path-concat`) run as `node/*`
- Node.js globals for JavaScript and TypeScript files, set in an override because Oxlint drops a top-level `env` from configs loaded through `extends`

Not ported: naming convention (as in the base package).

### `@jmlweb/tsconfig-base`

Base TypeScript configuration with strict type checking and modern defaults:

- `strict: true` - Enable all strict type checking options
- `target: ES2022` - Modern JavaScript target
- `module: NodeNext` - Node.js ESM module resolution
- `verbatimModuleSyntax: true` - Enforce explicit type-only imports
- `erasableSyntaxOnly: true` - No enums, namespaces or parameter properties
- `skipLibCheck: true` - Skip type checking of declaration files
- `noUncheckedIndexedAccess: true` - Require undefined checks for indexed access

This base configuration provides a solid foundation for TypeScript projects with emphasis on type safety.

### `@jmlweb/tsconfig-internal`

Internal TypeScript configuration for building packages within the monorepo. This is a private package (not published to npm) optimized for:

- Building packages with tsdown/Rolldown
- Dual CJS/ESM output
- Type declaration generation

**Note**: This package is for internal monorepo use only. For consuming projects, use `@jmlweb/tsconfig-base` instead.

### `@jmlweb/tsconfig-node`

TypeScript configuration for Node.js and CLI projects:

- Extends `@jmlweb/tsconfig-base`
- Excludes DOM types (`lib: ["ES2022"]`)
- Optimized for Node.js APIs and environments
- Suitable for backend services, CLI tools, and Node.js libraries

### `@jmlweb/tsconfig-react`

TypeScript configuration for React libraries with JSX support:

- Extends `@jmlweb/tsconfig-base`
- JSX support with `react-jsx` transform
- Suitable for React component libraries

### `@jmlweb/tsconfig-nextjs`

TypeScript configuration for Next.js applications:

- Extends `@jmlweb/tsconfig-react`
- Next.js plugin support
- Path aliases configuration
- SSR-compatible settings

### `@jmlweb/tsconfig-astro`

TypeScript configuration for Astro projects:

- Extends `@jmlweb/tsconfig-base`
- JSX `preserve`, DOM libs, `moduleResolution: "bundler"`, ESNext modules

### `@jmlweb/vitest-config`

Base Vitest configuration for testing:

- TypeScript support
- Coverage settings
- Sensible test defaults
- Factory function for customization

### `@jmlweb/tsdown-config-base`

Base tsdown configuration, the successor to the deprecated `@jmlweb/tsup-config-base`:

- Same helper API shape as the tsup package (`createTsdownConfig`, `createTsdownCliConfig`)
- Dual CJS/ESM output with `.d.ts` and `.d.cts`, keeping tsup's file extensions
- Every tsdown option accepted at the top level; externals through tsdown's own `deps.neverBundle` (`external` and `options` kept as deprecated aliases)
- Declarations via tsc, tsgo (TypeScript 7) or Oxc (`isolatedDeclarations`)

## PROJECT STRUCTURE

The monorepo follows a standard Turborepo structure:

```text
jmlweb-tooling/
├── packages/
│   ├── oxfmt-config-base/
│   ├── oxlint-config-base/
│   ├── oxlint-config-react/
│   ├── oxlint-config-node/
│   ├── tsconfig-base/
│   ├── tsconfig-node/
│   ├── tsconfig-react/
│   ├── tsconfig-nextjs/
│   ├── tsconfig-astro/
│   ├── tsconfig-internal/ (private, internal use only)
│   ├── vitest-config/
│   └── tsdown-config-base/
├── apps/
│   ├── docs/ (Starlight docs site)
│   ├── integration-tests/
│   ├── example-nodejs-typescript-api/
│   ├── example-react-typescript-app/
│   └── example-nodejs-javascript/
├── scripts/ (validation and release helpers)
├── turbo.json
├── package.json
└── docs/ (see docs/README.md)
```

- **packages/**: Contains all publishable configuration packages (and one private internal package)
- **apps/**: Contains test applications for validating packages
- **turbo.json**: Turborepo configuration for task orchestration
- **package.json**: Root package.json for workspace management

Each package in `packages/` is a standalone npm package that can be published independently, except for `tsconfig-internal` which is private and used only within the monorepo.

## PUBLISHING

All non-internal packages will be published to npm under the `@jmlweb` scope prefix, which corresponds to the username. This ensures:

- Clear ownership and identification
- Namespace organization
- Easy discovery and installation

**Versioning Strategy**: Packages follow semantic versioning (semver) and use [Changesets](https://github.com/changesets/changesets) for automated versioning and changelog generation. The workflow:

1. Developers create changesets using `pnpm changeset` after making changes
2. When changes are merged to `main`, CI automatically versions packages and generates changelogs
3. Packages with new versions are automatically published to npm

See [PUBLISHING-GUIDELINES.md](./PUBLISHING-GUIDELINES.md) for the publishing workflow.

**Example package names**:

- `@jmlweb/oxfmt-config-base`
- `@jmlweb/oxlint-config-base`
- `@jmlweb/oxlint-config-react`
- `@jmlweb/oxlint-config-node`
