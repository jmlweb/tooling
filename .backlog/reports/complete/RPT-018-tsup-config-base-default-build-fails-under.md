---
id: RPT-018
title: tsup-config-base default build fails under TypeScript 7 because dts needs the compiler API
type: bug
severity: medium
status: triaged
created: 2026-12-21
triaged: 2026-12-21
task-id: TSK-018
---

## Summary

`createTsupConfig()` and `createTsupCliConfig()` default to `dts: true`. tsup generates declarations with rollup-plugin-dts, which needs the TypeScript compiler API. TypeScript 7 does not ship that API and is the current npm `latest` (7.1.2), so the README Quick Start fails in a project that installs TypeScript today. The README does not mention the limit.

## Location

- `packages/tsup-config-base/src/index.ts:179` and `:190`: `dts: true` in `BASE_DEFAULTS` and `CLI_DEFAULTS`.
- `packages/tsup-config-base/README.md:20-36`: installation and Quick Start, with no TypeScript version constraint anywhere in the file.
- `packages/tsdown-config-base/README.md:156-169`: the sibling package documents declaration files under TypeScript 7.
- `apps/integration-tests/scripts/test-build-tools.mjs:53`: installs `typescript: '^5.9.3'`, so the integration suite cannot catch this.

## Reproduction

Scratch project using the dependencies of `packages/tsup-config-base` (tsup 9.0.0, typescript 7.1.2), one `src/index.ts` and `export default createTsupConfig()` in `tsup.config.mjs`. Running `tsup`:

```text
Error: rollup-plugin-dts requires the TypeScript compiler API. The installed typescript@7.1.2 does not provide it, and the `@typescript/typescript6` fallback is not installed.
TypeScript 7 does not ship a compiler API, so please additionally install the compatibility package:
  npm install -D @typescript/typescript6
```

Exit code 1. `dist` holds `index.js` and `index.cjs` but no declaration files.

Control: the same project with `createTsupConfig({ dts: false })` exits 0, so declaration generation is the only failing step. `createTsupCliConfig` with a selective shebang fails with the same error. tsup 8 was not tested.

## Suggested fix

Document the constraint in the README: stay on TypeScript 6, install `@typescript/typescript6` (the fallback named in the error, not verified here), or move to `@jmlweb/tsdown-config-base`. Add an integration case that runs the documented setup with TypeScript 7.
