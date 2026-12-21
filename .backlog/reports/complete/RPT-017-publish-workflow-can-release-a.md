---
id: RPT-017
title: Publish workflow can release a main commit that CI has not tested
type: security
severity: medium
status: triaged
created: 2026-12-21
triaged: 2026-12-21
task-id: TSK-017
---

## Summary

The publish workflow is gated on "CI succeeded", but the commit it releases is not the commit CI tested. `workflow_run` jobs run with `GITHUB_SHA` set to the latest commit of the default branch, and the `version` job checks out without a `ref`. If a commit lands on `main` after an earlier CI run succeeds and before the checkout, that newer commit is versioned, tagged and published to npm before its own CI finishes, or even if its CI fails later.

## Location

- `.github/workflows/publish.yml:26`: the gate only reads `github.event.workflow_run.conclusion`.
- `.github/workflows/publish.yml:31-36`: `actions/checkout` has no `ref`, so `github.event.workflow_run.head_sha` is never used.
- `.github/workflows/publish.yml:82-84`: the comment says a plain checkout "gets the triggering commit". The runs below show otherwise.
- `docs/CI.md:127`: documents that publishing "runs after the `CI` workflow succeeds on `main`".

## Observed output

CI runs on 2026-12-21 (`gh run list --workflow ci.yml`), as start, end, conclusion, commit:

```text
11:00:48Z  11:01:04Z  cancelled  8b822eb
11:00:50Z  11:03:14Z  success    393d4f9
```

Publish run 50785918015 was created at 11:01:06Z, when the CI run of `8b822eb` completed. Its `head_sha` is `393d4f9`, whose own CI run was still in progress until 11:03:14Z. The job was skipped only because the triggering run was cancelled. With a successful triggering run, the same resolution checks out the untested commit. The 2026-12-14 runs show the same pattern (publish run 49316155829, skipped, `head_sha` `e569b00`).

No release of an untested commit was observed. The CI concurrency group narrows the window by cancelling older runs, but does not close it: a push after the older run has finished is not cancelled.

## Related gap

The gate does not check `github.event.workflow_run.event` or the head repository. The `branches: [main]` filter matches the head branch name of the triggering run, so a successful `pull_request` CI run from a fork whose branch is called `main` should also start the workflow. It would release the repository's own `main`, not the fork's code. This part comes from reading the configuration and was not reproduced.

## Suggested fix

- Require `github.event.workflow_run.event == 'push'` in the job condition.
- Release only when `github.event.workflow_run.head_sha` is still the head of `main`; otherwise skip and let the newer commit's CI run trigger the release. Checking out the older SHA alone is not enough, because the version commit is pushed to `main`.
- Correct the comment at lines 82-84.
