---
id: RPT-026
title: eslint-config-astro silently skips every script block in .astro files
type: bug
severity: medium
status: triaged
created: 2026-12-27
triaged: 2026-12-27
task-id: TSK-026
---

## Summary

With `@jmlweb/eslint-config-astro`, nothing inside a `<script>` block of an `.astro` file is linted. ESLint exits 0 and prints no message, so the gap is invisible.

## Location

- `packages/eslint-config-astro/src/index.ts:20-23`: `disableTypeChecked` is applied to `**/*.astro` only
- `packages/eslint-config-base/src/index.ts:37`: `projectService: true` for `**/*.ts` and `**/*.tsx`

## Cause

`eslint-plugin-astro` extracts each script block into a virtual file such as `src/bad.astro/1_1.ts`. That path matches the base `**/*.ts` glob, so typescript-eslint looks it up in the project service and fails. The plugin's postprocessor drops the resulting fatal message, along with all linting of the block. Wrapping the processor shows what it receives:

```text
{"ruleId":null,"fatal":true,"severity":2,"message":"Parsing error: .../src/bad.astro/1_1.ts was not found by the project service. Consider either including it in the tsconfig.json or including it in allowDefaultProject."}
```

## Reproduction

Project with the packed config, eslint 10.17.0, eslint-plugin-astro 3.2.3, typescript-eslint 8.77.0, TypeScript 6, and `export { default } from '@jmlweb/eslint-config-astro'` as `eslint.config.js`. `src/bad.astro`:

```astro
<h1>x</h1>
<script>
  import { b } from "./b";
  import { a } from "./a";
  const v: any = a;
  enum E { A }
  Promise.resolve(1);
  const unused = b;
</script>
```

| Config                                                              | Result            |
| ------------------------------------------------------------------- | ----------------- |
| `@jmlweb/eslint-config-astro`                                       | no output, exit 0 |
| `tseslint.configs.recommended` and `astro.configs.recommended` only | 4 errors, exit 1  |
| Shared config plus `disableTypeChecked` for `**/*.astro/*.ts`       | 6 errors, exit 1  |

The last row reports unsorted imports, `any`, the enum and the unused variables, as expected.
