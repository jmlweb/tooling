---
id: LRN-031
title: A types selector makes the whole naming-convention rule require type information
status: active
tags: [eslint, react, typescript-eslint]
task: TSK-020
created: 2026-12-25
---

`@typescript-eslint/naming-convention` runs without type information until one selector uses `types`. Then it throws on every file without `projectService`, such as `.jsx`, and ESLint aborts the whole run.

Scope typed selectors to `**/*.ts` and `**/*.tsx`, and give JavaScript globs an untyped variant. When changing a shared override that also matches `.js` or `.jsx`, add a test case for those extensions: `.tsx` tests cannot catch this.
