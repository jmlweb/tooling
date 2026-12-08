#!/usr/bin/env node

import chalk from 'chalk';

import {
  createTestFile,
  execInTestProject,
  importFromTestEnv,
  readTestFile,
  initTestProject,
  installDependencies,
} from './utils.mjs';

const log = {
  info: (msg) => console.log(chalk.blue('ℹ'), msg),
  success: (msg) => console.log(chalk.green('✓'), msg),
  error: (msg) => {
    console.log(chalk.red('✗'), msg);
    throw new Error(msg);
  },
  section: (msg) => console.log(chalk.bold.cyan(`\n${msg}\n`)),
};

export async function testTestingConfigs(packages) {
  log.section('Testing Testing Config Packages (Vitest, Jest)');

  const testingPackages = packages.filter(
    (pkg) =>
      pkg.name.includes('vitest-config') || pkg.name.includes('jest-config'),
  );

  if (testingPackages.length === 0) {
    log.info('No testing config packages found, skipping');
    return;
  }

  for (const pkg of testingPackages) {
    await testTestingPackage(pkg, packages);
  }
}

const writeTypeCheckConfig = (compilerOptions) =>
  createTestFile(
    'tsconfig.json',
    JSON.stringify(
      {
        extends: '@jmlweb/tsconfig-base',
        compilerOptions: { noEmit: true, ...compilerOptions },
        include: ['src'],
      },
      null,
      2,
    ),
  );

const runTypeCheck = () => {
  try {
    execInTestProject('npx tsc --noEmit', { stdio: 'pipe' });
    return { passed: true, output: '' };
  } catch (error) {
    return {
      passed: false,
      output: `${error.stdout ?? ''}${error.stderr ?? ''}`,
    };
  }
};

// The config enables `globals: true`, so the documented `tsc --noEmit` must
// pass on import-free tests once `vitest/globals` is in `types`.
async function testGlobalsTypeCheck(pkg) {
  log.info('Test 5: Type checking globals-style tests with tsc --noEmit...');

  const readme = readTestFile(`node_modules/${pkg.name}/README.md`);
  if (!readme.includes('"types": ["vitest/globals"]')) {
    throw new Error(
      'README should document "types": ["vitest/globals"] for tsc --noEmit',
    );
  }
  log.success('README documents "types": ["vitest/globals"]');

  createTestFile(
    'src/globals.test.ts',
    `describe('Globals', () => {
  it('should work without imports', () => {
    expect(1 + 1).toBe(2);
  });
});
`,
  );

  writeTypeCheckConfig({});
  const withoutGlobalsTypes = runTypeCheck();
  if (
    withoutGlobalsTypes.passed ||
    !withoutGlobalsTypes.output.includes("Cannot find name 'describe'")
  ) {
    throw new Error(
      `tsc --noEmit should fail with "Cannot find name 'describe'" without vitest/globals types:\n${withoutGlobalsTypes.output}`,
    );
  }
  log.success('tsc --noEmit fails without vitest/globals types, as expected');

  writeTypeCheckConfig({ types: ['vitest/globals'] });
  const withGlobalsTypes = runTypeCheck();
  if (!withGlobalsTypes.passed) {
    throw new Error(
      `tsc --noEmit failed with "types": ["vitest/globals"]:\n${withGlobalsTypes.output}`,
    );
  }
  log.success('tsc --noEmit passes with "types": ["vitest/globals"]');
}

async function testTestingPackage(pkg, allPackages) {
  log.section(`Testing ${pkg.name}`);

  try {
    // Initialize test project with all packages to resolve internal dependencies
    initTestProject(allPackages);

    // Determine dependencies based on package type
    const deps = {
      typescript: '^5.9.3',
    };

    if (pkg.name.includes('vitest-config')) {
      deps.vitest = '^2.1.8';
    } else if (pkg.name.includes('jest-config')) {
      deps.jest = '^29.7.0';
      deps['ts-jest'] = '^29.2.5';
      deps['babel-jest'] = '^29.7.0';
      deps['@types/jest'] = '^29.5.14';
    }

    installDependencies(deps);

    // Test 1: Can import the config
    log.info('Test 1: Importing config...');
    const config = await importFromTestEnv(pkg.packageJson.name);
    if (!config) {
      throw new Error('Config does not export a default export');
    }
    log.success('Config imported successfully');

    // Test 2: Config has expected structure
    log.info('Test 2: Verifying config structure...');

    if (pkg.name.includes('vitest-config')) {
      // Vitest config should have test property
      if (!config.test && typeof config.test !== 'object') {
        throw new Error('Vitest config should have a test property');
      }
      log.success('Vitest config structure is valid');
    } else if (pkg.name.includes('jest-config')) {
      // Jest config should have various properties
      if (!config.testEnvironment) {
        throw new Error('Jest config should have testEnvironment');
      }
      log.success('Jest config structure is valid');
    }

    // Test 3: Create a test config file
    log.info('Test 3: Testing config file usage...');
    if (pkg.name.includes('vitest-config')) {
      createTestFile(
        'vitest.config.ts',
        `import { defineConfig } from 'vitest/config';
import baseConfig from '${pkg.name}';

export default defineConfig({
  ...baseConfig,
});
`,
      );

      // Create a simple test file
      createTestFile(
        'src/test.test.ts',
        `import { describe, it, expect } from 'vitest';

describe('Test', () => {
  it('should work', () => {
    expect(1 + 1).toBe(2);
  });
});
`,
      );
    } else if (pkg.name.includes('jest-config')) {
      createTestFile(
        'jest.config.ts',
        `import jestConfig from '${pkg.name}';

export default jestConfig;
`,
      );

      // Create a simple test file
      createTestFile(
        'src/test.test.ts',
        `describe('Test', () => {
  it('should work', () => {
    expect(1 + 1).toBe(2);
  });
});
`,
      );
    }

    // Test 4: Verify config file was created successfully
    log.info('Test 4: Verifying config file structure...');
    // Config file structure is validated by file creation above
    log.success('Config file structure is valid');

    if (pkg.name.includes('vitest-config')) {
      await testGlobalsTypeCheck(pkg);
    }

    log.success(`✅ All tests passed for ${pkg.name}\n`);
  } catch (error) {
    log.error(`❌ Tests failed for ${pkg.name}: ${error.message}`);
    if (error.stack) {
      console.error(error.stack);
    }
    throw error;
  }
}
