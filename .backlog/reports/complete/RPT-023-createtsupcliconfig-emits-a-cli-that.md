---
id: RPT-023
title: createTsupCliConfig emits a CLI that is a syntax error when the source already has a shebang
type: bug
severity: medium
status: triaged
created: 2026-12-25
triaged: 2026-12-25
task-id: TSK-023
---

## Summary

`createTsupCliConfig` always adds its shebang through `banner`. When the entry source already starts with `#!/usr/bin/env node`, the output gets two shebang lines. The second one is invalid JavaScript, so the built CLI does not start. The build itself exits 0.

`@jmlweb/tsdown-config-base` handles this case: its README (line 122) says that an entry whose source already starts with a shebang keeps its own. The tsup README does not mention it.

## Location

- `packages/tsup-config-base/src/index.ts:322`: `banner: { js: SHEBANG }` when the shebang applies to every entry (the default).
- `packages/tsup-config-base/src/index.ts:369`: the same banner for a selective shebang.
- `packages/tsup-config-base/README.md:70`: the CLI example promises a `dist/cli.js` with one shebang.

## Reproduction

Scratch project with tsup 9.0.0, `"type": "module"`, `createTsupCliConfig({ dts: false })` and this `src/cli.ts`:

```ts
#!/usr/bin/env node
console.log("hi");
```

The build exits 0. `dist/cli.js` starts with:

```text
#!/usr/bin/env node
#!/usr/bin/env node

// src/cli.ts
```

`node dist/cli.js` fails:

```text
file:///.../dist/cli.js:2
#!/usr/bin/env node
^
SyntaxError: Invalid or unexpected token
```

Control: the same project with `shebang: false` builds one shebang line and prints `hi`. The selective path (line 369) was not built; it uses the same banner.

## Suggested fix

Do not add the banner to entries whose source already starts with `#!`, as the tsdown preset does. `createOwnShebangDetector` in `packages/tsdown-config-base/src/index.ts` is the reference for the behaviour, but it is a Rolldown plugin and cannot be reused as is.
