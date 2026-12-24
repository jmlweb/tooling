---
id: RPT-022
title: validate:code-blocks fails on clean docs and its fix mode mislabels and de-indents fences
type: bug
severity: low
status: triaged
created: 2026-12-23
triaged: 2026-12-23
task-id: TSK-022
---

## Summary

`pnpm validate:code-blocks` is listed as a validation command, but it exits 1 on a clean `main` with false positives. `pnpm validate:code-blocks:fix` then writes wrong labels into the docs and removes the indentation of fences inside list items.

The false positives come from the rule-based fallback used when the Ollama model is not available:

- Code with no TypeScript-only syntax is classified as `javascript`, and a `typescript` label is then an error. A `tsup.config.ts` example with only imports and a default export is valid TypeScript, but gets reported.
- Shell blocks that start with a comment or with a command missing from a fixed list, such as `npx`, are classified as `text` or `markdown`.

## Location

- `scripts/validate-markdown-code-blocks.mjs:515-568`: `detectCodeLanguage` defaults to `javascript`.
- `scripts/validate-markdown-code-blocks.mjs:572-679`: `detectLanguageFallback`, with the list of shell commands.
- `scripts/validate-markdown-code-blocks.mjs:871`: the fix replaces the whole line with the fence and the language, dropping any indentation.
- `docs/README.md:21` and `docs/DOCUMENTATION-GUIDELINES.md:68`: document the command.

## Reproduction

`pnpm validate:code-blocks` on commit 5ff4b63, with Ollama running but without the default `codellama:7b` model:

```text
Summary: Found 40 issue(s) in 18 file(s)
```

Exit code 1. Of these, 22 are "Specified: typescript, Detected: javascript" and 5 are "Specified: bash, Detected: text". Results with the model installed were not checked.

Running the script with `--fix` in a scratch clone changed 12 files outside `.backlog/`. In `docs/CI.md`, a block inside a numbered list went from three spaces of indentation and the `bash` label to this opening line at column 0:

````text
```text
   # Validate all packages
   node scripts/validate-all-packages.mjs
````

Without the indentation, the opening fence ends the list item.

## Suggested fix

Accept `typescript` for blocks detected as `javascript`, since the fallback cannot tell them apart. Do not report a labelled block when the fallback has no positive match for another language. Keep the original indentation when fixing. Add a test for these cases.
