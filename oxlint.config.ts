import baseConfig from '@jmlweb/oxlint-config-base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [baseConfig],
  options: {
    typeAware: true,
  },
  env: {
    node: true,
  },
  ignorePatterns: [
    '**/dist/**',
    '.husky/**',
    // Each example app is linted by its own lint task and config
    'apps/example-*/**',
  ],
  overrides: [
    {
      files: ['scripts/**/*.mjs', 'apps/integration-tests/scripts/**/*.mjs'],
      rules: {
        'eslint/no-unused-vars': 'off',
      },
    },
    {
      // A default export is the public API of the config packages
      files: ['packages/*/src/**'],
      rules: {
        'import/no-default-export': 'off',
      },
    },
  ],
});
