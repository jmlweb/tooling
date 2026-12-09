---
id: RPT-015
title: eslint-config-react naming-convention rejects non-exported arrow function components
type: bug
severity: medium
status: triaged
created: 2026-12-09
triaged: 2026-12-09
task-id: TSK-015
---

## Summary

`@jmlweb/eslint-config-react` rejects every non-exported React component written as a `const` arrow function (also `memo(...)` / `forwardRef(...)` wrappers). The `@typescript-eslint/naming-convention` override for `**/*.tsx` / `**/*.jsx` only allows `PascalCase` for variables that are both `const` and `exported`:

- `packages/eslint-config-react/src/index.ts:61`: `{ selector: 'variable', format: ['camelCase', 'UPPER_CASE'] }`
- `packages/eslint-config-react/src/index.ts:62-66`: `PascalCase` allowed only with `modifiers: ['const', 'exported']`

There is no compliant spelling: renaming the component to camelCase changes JSX semantics (`<item />` compiles to a DOM tag, not a component). The only way out is to disable the rule, export a private component, or switch to a function declaration, which contradicts the const + arrow style the config otherwise encourages.

`packages/eslint-config-react/README.md:127` documents: "The naming convention is relaxed so functions may be `PascalCase` (components)."

## Reproduction

In a directory inside `packages/eslint-config-react` (so the plugins resolve), with a `tsconfig.json` including `*.tsx` and an `eslint.config.mjs` that spreads `../dist/index.js`:

```tsx
const Item = ({ label }: { label: string }) => <li>{label}</li>;

export const List = () => (
  <ul>
    <Item label="a" />
  </ul>
);
```

Observed output of `eslint app.tsx`:

```text
1:7  error  Variable name `Item` must match one of the following formats: camelCase, UPPER_CASE  @typescript-eslint/naming-convention
```

## Possible fix

Add a variable entry scoped to function values, for example `{ selector: 'variable', types: ['function'], format: ['camelCase', 'PascalCase'] }` (type information is already enabled through `projectService` in `@jmlweb/eslint-config-base`), and cover the case with a test.
