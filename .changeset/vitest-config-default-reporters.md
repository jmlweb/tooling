---
'@jmlweb/vitest-config': major
---

Use Vitest's default reporters and a text-only coverage report.

- `reporters` is no longer set. It was `['verbose']`, which turned off the low-output reporter recent Vitest versions pick under an AI coding agent and the `github-actions` reporter they add in CI. Set `reporters: ['verbose']` in your own config to keep the old output.
- `coverage.reporter` is `['text']`. It was `['text', 'json', 'html']`, so `coverage/index.html` and `coverage/coverage-final.json` are no longer written. Set `coverage.reporter` in your own config if a person or a coverage service reads those files.
- `testTimeout` and `hookTimeout` are no longer set. The values were Vitest's defaults, so nothing changes.
