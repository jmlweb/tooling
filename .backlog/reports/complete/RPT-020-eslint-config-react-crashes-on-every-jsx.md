---
id: RPT-020
title: eslint-config-react crashes on every .jsx file because naming-convention needs type information
type: bug
severity: high
status: triaged
created: 2026-12-23
triaged: 2026-12-23
task-id: TSK-020
---

## Summary

`@jmlweb/eslint-config-react` 6.0.7 crashes ESLint as soon as a run reaches a `.jsx` file. The `@typescript-eslint/naming-convention` override for `**/*.tsx` and `**/*.jsx` has a selector with `types: ['function']`, which needs type information. `projectService` is only set for `.ts` and `.tsx`, so on `.jsx` the rule throws and the whole run aborts: no other file gets a report.

The selector was added by TSK-015 (commit bad8bb3).

## Location

- `packages/eslint-config-react/src/index.ts:36`: the override applies to `**/*.tsx` and `**/*.jsx`.
- `packages/eslint-config-react/src/index.ts:69-73`: the selector with `types: ['function']`.
- `packages/eslint-config-base/src/index.ts`: `projectService: true` is set only for `TYPESCRIPT_FILES` (`**/*.ts`, `**/*.tsx`).
- `packages/eslint-config-react/README.md:105`: documents `**/*.jsx` as covered by the JSX rules.
- `packages/eslint-config-react/test/index.test.mjs`: only has `.tsx` cases.

## Reproduction

Scratch project with the built config as `eslint.config.js`, a `tsconfig.json`, `broken.js` containing `debugger;` and this `Item.jsx`:

```jsx
export const Item = () => <li />;
```

`eslint .` (ESLint 10.17.0) exits 2 and never reports the `debugger` in `broken.js`:

```text
Error: You have used a rule which requires type information, but don't have parserOptions set to generate type information for this file.
Occurred while linting Item.jsx:1
Rule: "@typescript-eslint/naming-convention"
```

Control: the same config without the `types: ['function']` selector, run on `Item.jsx` and `broken.js`, exits 1 and reports only `no-debugger` in `broken.js`. `Item.jsx` is clean.

## Suggested fix

Keep the typed selector on `**/*.tsx` only. For `**/*.jsx`, use a naming-convention entry that needs no type information, or turn the rule off. Private `PascalCase` components must stay valid in `.jsx`.
