# 📦 Integration Tests

Verify packages work as consumers get them: packed to tarballs, installed in a temp project, then exercised.

## 🚀 Run

```bash
pnpm test --filter @jmlweb/integration-tests
```

Runs in CI (see [`docs/CI.md`](../../docs/CI.md)).

## 🔄 Flow

1. Pack all workspace packages
2. Create a temp project and install the tarballs
3. Run each suite
4. Clean up

## 🧪 Suites (`scripts/`)

| File                        | Covers                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------ |
| `test-oxc.mjs`              | Oxfmt/Oxlint configs run on fixtures: output, native, type-aware and JS plugin rules |
| `test-tsconfig.mjs`         | TypeScript configs                                                                   |
| `test-testing-configs.mjs`  | Vitest config                                                                        |
| `test-build-tools.mjs`      | tsdown config (real build)                                                           |
| `test-publish-workflow.mjs` | Release gate of `publish.yml`; needs no packed packages, so it also runs on its own  |
| `test-publish-dry-run.mjs`  | Dry and real runs of `publish.yml` against a local repository; also runs on its own  |

`run-tests.mjs` is the entry point; `utils.mjs` holds shared helpers.
