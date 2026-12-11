---
id: TSK-015
title: Fix: eslint-config-react naming-convention rejects non-exported arrow function components
status: complete
priority: P3
tags: [eslint, react, bug]
created: 2026-12-09
source: report/RPT-015
depends-on: []
started: 2026-12-11
completed: 2026-12-11
---

# Fix: eslint-config-react naming-convention rejects non-exported arrow function components

## Description

### Context

From RPT-015. The `@typescript-eslint/naming-convention` override in `packages/eslint-config-react/src/index.ts:61-66` only allows `PascalCase` for `const` + `exported` variables, so every module-private arrow component (`const Item = () => <li />`, `memo(...)`, `forwardRef(...)`) fails lint. camelCase is not an option because lowercase JSX tags compile to DOM elements. README line 127 promises PascalCase components.

### Approach

Add a `{ selector: 'variable', types: ['function'], format: ['camelCase', 'PascalCase'] }` entry (type information is already on via `projectService`), verify `memo`/`forwardRef` results match the `function` type selector, add a test, update the README note, and add a patch changeset.

## Acceptance Criteria

- [x] A non-exported `const Item = () => <li />` in a .tsx file reports no @typescript-eslint/naming-convention error
- [x] Exported const arrow components and function-declaration components still pass
- [x] Non-function variables still must be camelCase or UPPER_CASE (PascalCase data variables are still rejected)
- [x] A test in packages/eslint-config-react covers the non-exported component case
- [x] packages/eslint-config-react/README.md naming-convention note matches the new behaviour and a changeset is added

## Notes

## Learnings

- LRN-026: naming-convention types: ['function'] needs callable types, not any
- LRN-027: Turbo cannot spawn tasks on hustle host; run pnpm -r instead
## Progress Log

- [2026-12-09] Created
- [2026-12-11] Started
- [2026-12-11] criterion 1 — evidence: pnpm --filter @jmlweb/eslint-config-react test → 'allows a non-exported PascalCase arrow component' passes (failed before the fix with 'Variable name `Item` must match ... camelCase, UPPER_CASE') (2026-12-11)
- [2026-12-11] criterion 2 — evidence: pnpm --filter @jmlweb/eslint-config-react test → 'allows exported arrow and function declaration components' passes (2026-12-11)
- [2026-12-11] criterion 3 — evidence: pnpm --filter @jmlweb/eslint-config-react test → 'rejects a non-exported PascalCase data variable' passes (one naming-convention error on Settings) (2026-12-11)
- [2026-12-11] criterion 4 — evidence: packages/eslint-config-react/test/index.test.mjs added, pnpm -r --filter ./packages/** run test → eslint-config-react pass 5 fail 0 (2026-12-11)
- [2026-12-11] criterion 5 — evidence: README naming note (and docs site eslint/react.mdx) rewritten; .changeset/eslint-config-react-private-components.md patch added; pnpm format:check and validate:docs → pass (2026-12-11)
- [2026-12-11] Completed