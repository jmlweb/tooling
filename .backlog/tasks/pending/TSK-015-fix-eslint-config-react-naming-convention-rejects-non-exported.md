---
id: TSK-015
title: Fix: eslint-config-react naming-convention rejects non-exported arrow function components
status: pending
priority: P3
tags: [eslint, react, bug]
created: 2026-12-09
source: report/RPT-015
depends-on: []
---

# Fix: eslint-config-react naming-convention rejects non-exported arrow function components

## Description

### Context

From RPT-015. The `@typescript-eslint/naming-convention` override in `packages/eslint-config-react/src/index.ts:61-66` only allows `PascalCase` for `const` + `exported` variables, so every module-private arrow component (`const Item = () => <li />`, `memo(...)`, `forwardRef(...)`) fails lint. camelCase is not an option because lowercase JSX tags compile to DOM elements. README line 127 promises PascalCase components.

### Approach

Add a `{ selector: 'variable', types: ['function'], format: ['camelCase', 'PascalCase'] }` entry (type information is already on via `projectService`), verify `memo`/`forwardRef` results match the `function` type selector, add a test, update the README note, and add a patch changeset.

## Acceptance Criteria

- [ ] A non-exported `const Item = () => <li />` in a .tsx file reports no @typescript-eslint/naming-convention error
- [ ] Exported const arrow components and function-declaration components still pass
- [ ] Non-function variables still must be camelCase or UPPER_CASE (PascalCase data variables are still rejected)
- [ ] A test in packages/eslint-config-react covers the non-exported component case
- [ ] packages/eslint-config-react/README.md naming-convention note matches the new behaviour and a changeset is added

## Notes

## Learnings

## Progress Log

- [2026-12-09] Created