---
id: RPT-032
title: tsconfig READMEs document peer ranges of ^2.0.0 while the packages require ^3
type: bug
severity: low
status: triaged
created: 2026-12-31
triaged: 2026-12-31
task-id: TSK-032
---

## Summary

The "Peer Dependencies" sections of four tsconfig packages name version 2 of the config they extend. The packages are at 3.0.0 and declare `workspace:^`, which resolves to a `^3` range when packed. Following the documented range makes `npm install` fail.

## Location

- `packages/tsconfig-node/README.md:123`: `@jmlweb/tsconfig-base` (^2.0.0)
- `packages/tsconfig-astro/README.md:121`: `@jmlweb/tsconfig-base` (^2.0.0)
- `packages/tsconfig-react/README.md:120`: `@jmlweb/tsconfig-base` (^2.0.0)
- `packages/tsconfig-nextjs/README.md:124`: `@jmlweb/tsconfig-react` (^2.0.0) and `@jmlweb/tsconfig-base` (^2.0.0)

The docs pages under `apps/docs/src/content/docs/typescript/` are generated from these files and repeat the ranges. The `^2.0.0` in each "1.x → 2.0.0" migration section is correct and must stay.

## Observed

Peer ranges in the tarballs built by `pnpm pack`:

```text
@jmlweb/tsconfig-node     @jmlweb/tsconfig-base ^3.1.0
@jmlweb/tsconfig-astro    @jmlweb/tsconfig-base ^3.1.0
@jmlweb/tsconfig-react    @jmlweb/tsconfig-base ^3.1.0
@jmlweb/tsconfig-nextjs   @jmlweb/tsconfig-react ^3.0.0
```

Installing the published package with the documented range, `npm i -D @jmlweb/tsconfig-node@latest @jmlweb/tsconfig-base@^2.0.0 typescript@6.0.3 @types/node`:

```text
npm error code ERESOLVE
npm error Found: @jmlweb/tsconfig-base@2.0.1
npm error peer @jmlweb/tsconfig-base@"^3.0.0" from @jmlweb/tsconfig-node@3.0.0
```

## Suggested fix

Correct the ranges, or drop the hand-written versions and name only the package, since every major release makes them wrong again. Regenerate the docs pages. TSK-029 edits the `typescript` line in the same section of the tsconfig-nextjs README but does not cover these ranges.
