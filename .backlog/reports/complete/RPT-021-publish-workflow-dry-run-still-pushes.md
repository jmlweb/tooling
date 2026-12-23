---
id: RPT-021
title: Publish workflow dry-run still pushes the version commit to main
type: bug
severity: medium
status: triaged
created: 2026-12-23
triaged: 2026-12-23
task-id: TSK-021
---

## Summary

A manual run of the publish workflow with `dry-run: true` still versions the packages and pushes the version commit to `main`. The input is described as "Run in dry-run mode (no actual publish)", but only the `publish` job reads it. The `version` job consumes the changesets, bumps versions, commits and runs `git push` in both modes.

The bumped versions are not on npm, so `detect-changes` selects them in the next publish run that is not a dry run, and they get released. A dry run therefore prepares a real release.

## Location

- `.github/workflows/publish.yml:11-15`: the `dry-run` input.
- `.github/workflows/publish.yml`, step "Version packages": `pnpm changeset version`, `git commit` and `git push`, with no check of `inputs.dry-run`.
- `.github/workflows/publish.yml:208` and `:221`: the first steps that read `inputs.dry-run`; both are in the `publish` job.
- `docs/CI.md:127`: documents "optional dry-run" without this effect.

## Reproduction

The workflow itself was not dispatched, because that would push to `main`. The commands of the "Version packages" step were run in a scratch clone whose `origin` is a local bare repository, with one patch changeset for `@jmlweb/commitlint-config`:

```text
before 09d446247 4.1.1
 D .changeset/probe.md
 M packages/commitlint-config/CHANGELOG.md
 M packages/commitlint-config/package.json
after cf039aed8 4.1.2
```

The columns are the head of `origin/main` and the package version. No condition in the workflow skips these commands in a dry run.

## Relation to TSK-017

TSK-017 changes when the `version` job starts and asks that dry-run "still works". It does not cover the push described here.

## Suggested fix

Skip the push when `inputs.dry-run` is true. Later jobs check out `needs.version.outputs.sha`, which would then not exist on the remote or not contain the bumped versions, so the dry run must version the packages again in the jobs that need them, or pass them along as an artifact.
