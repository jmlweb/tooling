---
'@jmlweb/eslint-config-react': patch
---

Allow `PascalCase` for non-exported function-typed variables in `.tsx`/`.jsx` files, so module-private components such as `const Item = () => <li />`, `memo(...)` and `forwardRef(...)` no longer fail `@typescript-eslint/naming-convention`. Non-function variables must still be `camelCase` or `UPPER_CASE`.
