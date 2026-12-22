---
id: LRN-029
title: Oxc integration error 'Unexpected token F ... is not valid JSON' means the Oxlint config failed to load
status: active
tags: [oxlint, testing, integration]
task: TSK-016
created: 2026-12-21
---

test-oxc.mjs parses `oxlint --format=json` stdout. When the config cannot load, Oxlint prints "Failed to parse oxlint configuration file." there instead of JSON, so the suite only shows a JSON.parse error. Run `pnpm exec oxlint --format=json <fixture>` in the test project to see the real cause, for example an auto-installed typescript@7 peer crashing ts-api-utils with "reading 'Intrinsic'".
