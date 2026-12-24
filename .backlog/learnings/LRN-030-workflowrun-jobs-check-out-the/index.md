---
id: LRN-030
title: workflow_run jobs check out the head of main, not the commit CI tested
status: active
tags: [ci, github-actions, release, publish]
task: TSK-017
created: 2026-12-23
---

In a `workflow_run` job `GITHUB_SHA` is the head of the default branch when the event fired, so a checkout without `ref` can get a commit newer than `workflow_run.head_sha`. Checking out `head_sha` explicitly is not a fix for a job that pushes to `main`: it leaves a detached HEAD, and an outdated one. Compare `head_sha` with `git ls-remote origin refs/heads/main` in a gate job instead and skip when they differ.

Capture the `ls-remote` output in a variable before parsing it. GitHub's default step shell is `bash -e` without `pipefail`, so `git ls-remote ... | cut -f1` hides a network failure and looks like "main moved".

Skipping relies on the newer commit's own CI run to release. A `[skip ci]` commit or a failed run leaves the release pending until the next push or a manual run.
