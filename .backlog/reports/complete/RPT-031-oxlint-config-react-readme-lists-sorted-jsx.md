---
id: RPT-031
title: oxlint-config-react README lists sorted JSX props as a feature, but no rule enforces it
type: bug
severity: low
status: triaged
created: 2026-12-31
triaged: 2026-12-31
task-id: TSK-031
---

## Summary

The Features list of the `@jmlweb/oxlint-config-react` README promises "Sorted JSX props: Reserved first, then shorthand, callbacks last". The rule behind it, `perfectionist/sort-jsx-props`, was removed from the package. The same README says so further down: "No JSX prop sorting: prop order is not enforced".

## Location

- `packages/oxlint-config-react/README.md:13`: the feature that no longer exists
- `packages/oxlint-config-react/README.md:97`: the statement that contradicts it
- `packages/oxlint-config-react/CHANGELOG.md:19`: the entry that records the removal
- `apps/docs/src/content/docs/oxlint/react.mdx:19`: the generated docs page repeats the claim

## Reproduction

Scratch project with the packed `@jmlweb/oxlint-config-react@0.2.0`, Oxlint 1.100.0 and TypeScript 6.0.3, using the README Quick Start config plus `env: { browser: true }`.

`src/A.tsx`, with a callback first and the reserved `key` last:

```tsx
export const A = ({ onClick }: { onClick: () => void }) => (
  <button type="button" onClick={onClick} disabled className="z" aria-label="a" key="k" />
);
```

`npx oxlint src` prints nothing and exits 0.

## Suggested fix

Delete line 13 of the README and regenerate the docs page with `pnpm docs:generate`.
