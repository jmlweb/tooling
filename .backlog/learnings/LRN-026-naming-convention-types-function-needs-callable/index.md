---
id: LRN-026
title: naming-convention types: ['function'] needs callable types, not any
status: active
tags: [eslint, react, typescript-eslint]
task: TSK-015
created: 2026-12-11
---

In @typescript-eslint/naming-convention, a selector entry with `types: ['function']` only matches when the variable's TypeScript type has call signatures, so it needs type information (projectService). It matches arrow functions and wrapper results that are callable types, such as React's MemoExoticComponent / ForwardRefExoticComponent. If the wrapped value resolves to `any` (e.g. react types missing), it does not match. A test can stand in for `memo` with a local `declare function memo<P>(c: (p: P) => unknown): { (p: P): unknown }`, which avoids adding react as a devDependency.
