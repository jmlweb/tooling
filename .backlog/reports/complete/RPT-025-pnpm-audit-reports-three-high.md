---
id: RPT-025
title: pnpm audit reports three high advisories in domutils and parse5 that Dependabot could not fix
type: security
severity: medium
status: triaged
created: 2026-12-25
triaged: 2026-12-25
task-id: TSK-025
---

## Summary

`pnpm audit` reports 3 high-severity denial-of-service advisories in transitive dependencies. The Dependabot update for `domutils` failed on 2026-12-24, and no pull request is open. `docs/DEPENDENCIES.md:25` says security advisories are handled immediately, and line 51 says where a transitive one goes when upstream has no fix.

The exposure is low, which is why this is medium and not high: both packages reach the lockfile through Astro and its docs plugins, which process this repository's own content at build time.

## Location

- `pnpm-workspace.yaml:5`: the `overrides` block has no entry for either package.

| Package  | Locked | Advisories                                        | Fixed in |
| -------- | ------ | ------------------------------------------------- | -------- |
| domutils | 3.2.2  | GHSA-42h4-gpjh-8xhf, GHSA-67qx-9g9r-35qr          | 4.1.0    |
| parse5   | 7.3.0  | GHSA-wp8c-jm64-5g84                               | 8.1.1    |

- `domutils`: `astro > svgo > css-select > domutils`. The latest `svgo` (4.1.0) still asks for `css-select@^6.0.0`.
- `parse5`: `apps/docs > starlight-llms-txt > rehype-parse > hast-util-from-html > parse5`. `hast-util-from-html@2.1.0` already depends on `parse5@^8.0.0`.

## Reproduction

`pnpm audit --json`, vulnerabilities by severity on `f2a67b1`:

```text
{"info":0,"low":1,"moderate":13,"high":3,"critical":0}
```

The failed Dependabot run is named "npm_and_yarn in /. for domutils - Update #1819930381".

## Suggested fix

Tried in a scratch clone, with these entries added to `overrides`:

```yaml
'domutils@<4.1.0': '>=4.1.0'
'parse5@>=7 <8.1.1': '>=8.1.1'
```

After `pnpm install --no-frozen-lockfile`, the audit shows no high advisory (low 1, moderate 9). All packages build, and the docs site builds the same 26 pages with `llms*.txt` files of the same size. For `parse5`, updating `hast-util-from-html` in the lockfile may be enough without an override; that was not tried.

The remaining moderate and low advisories (`css-what`, `glob`, `minimatch`, `semver`) were not investigated.
