---
id: RPT-029
title: tsconfig-node, tsconfig-astro and tsconfig-nextjs accept TypeScript versions that reject erasableSyntaxOnly
type: bug
severity: low
status: triaged
created: 2026-12-29
triaged: 2026-12-29
task-id: TSK-029
---

## Summary

`@jmlweb/tsconfig-base` 3.0.0 set `erasableSyntaxOnly`, which needs TypeScript 5.8. The `typescript` peer ranges of three presets that extend it were not raised. A project on TypeScript 5.7 installs without a peer warning, and then every `tsc` run fails.

## Location

- `packages/tsconfig-base/tsconfig.json:21`: `"erasableSyntaxOnly": true`.
- `packages/tsconfig-node/package.json:43`: `"typescript": ">=5.0.0"`. Its README line 124 says `>=5.8.0`.
- `packages/tsconfig-astro/package.json:43`: `"typescript": ">=5.0.0"`. Its README line 123 says `>=5.8.0`.
- `packages/tsconfig-nextjs/package.json:44`: `"typescript": ">=5.5.0"`. Its README line 126 repeats that range, while line 119 requires 5.8.0.
- `README.md:6` in `tsconfig-base`, `tsconfig-node`, `tsconfig-astro` and `tsconfig-react`: the badge says TypeScript 5.0+. In `tsconfig-nextjs` it says 5.5+.

`tsconfig-base` and `tsconfig-react` declare no `typescript` peer, so only their badges are wrong.

## Reproduction

Scratch project with the packed `@jmlweb/tsconfig-base` and `@jmlweb/tsconfig-node`, `typescript@5.7` and `@types/node@22`. `npm install` succeeds. With a `tsconfig.json` that extends `@jmlweb/tsconfig-node`, `npx tsc` exits 2:

```text
Version 5.7.3
node_modules/@jmlweb/tsconfig-base/tsconfig.json(21,5): error TS5023: Unknown compiler option 'erasableSyntaxOnly'.
```

Extending `@jmlweb/tsconfig-astro` or `@jmlweb/tsconfig-nextjs` prints the same error with TypeScript 5.7.3.

Control: with TypeScript 5.8.3 the `tsconfig-node` project exits 0.

## Suggested fix

Set the `typescript` peer range to `>=5.8.0` in the three packages, and correct the five badges and the `tsconfig-nextjs` README.
