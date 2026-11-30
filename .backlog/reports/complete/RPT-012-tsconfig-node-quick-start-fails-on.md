---
id: RPT-012
title: tsconfig-node Quick Start fails on TypeScript 6: Node globals and node: modules unresolved
type: bug
severity: medium
status: triaged
created: 2026-11-29
triaged: 2026-11-29
task-id: TSK-012
---

## Summary

`@jmlweb/tsconfig-node` is the Node.js preset, but it does not set `compilerOptions.types`. TypeScript 6 (the version this repo pins, 6.0.3) defaults `types` to `[]`, so `@types/node` is no longer picked up automatically. A project that follows the package README Quick Start cannot typecheck any Node.js code, even with `@types/node` installed.

## Location

- `packages/tsconfig-node/tsconfig.json:5-7`: `compilerOptions` only sets `lib: ["ES2022"]`, no `types`.
- `packages/tsconfig-node/README.md:25-34`: Quick Start config, presented as working as-is.
- `packages/tsconfig-node/README.md:84-93`: `"types": ["node"]` only appears as an optional "Extending" example.
- `packages/tsconfig-node/package.json`: `peerDependencies.typescript` is `>=5.0.0`, so TS 6 is supported.

Related learning: LRN-018 (TS 6 defaults `types` to `[]`) covers the repo's own tsconfigs, not this published preset.

## Reproduction

Scratch project with `node_modules/@jmlweb/tsconfig-node`, `@jmlweb/tsconfig-base` and `@types/node@26.6.5` installed, `package.json` `{"type":"module"}`, the README Quick Start `tsconfig.json`, and `src/index.ts`:

```ts
import { readFile } from 'node:fs/promises';
console.log(process.argv, await readFile('x'));
```

`tsc --noEmit -p .` with TypeScript 6.0.3:

```text
src/index.ts(1,26): error TS2591: Cannot find name 'node:fs/promises'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig.
src/index.ts(2,1): error TS2584: Cannot find name 'console'. Do you need to change your target library? Try changing the 'lib' compiler option to include 'dom'.
src/index.ts(2,13): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig.
EXIT 2
```

Adding `"types": ["node"]` to the same tsconfig makes `tsc` exit 0.

## Suggested fix

Add `"types": ["node"]` to `packages/tsconfig-node/tsconfig.json`, list `@types/node` in the README install command (and as an optional peer dependency if desired), update the Configuration Details table, and add a test or integration check that typechecks a `node:` import with the preset.
