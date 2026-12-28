#!/usr/bin/env node

import chalk from 'chalk';

import {
  createTestFile,
  execInTestProject,
  importFromTestEnv,
  initTestProject,
  installDependencies,
  testFileExists,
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

export async function testBuildToolConfigs(packages) {
  log.section('Testing Build Tool Config Packages');

  const buildToolPackages = packages.filter((pkg) =>
    pkg.name.includes('tsdown-config'),
  );

  if (buildToolPackages.length === 0) {
    log.info('No build tool config packages found, skipping');
    return;
  }

  for (const pkg of buildToolPackages) {
    await testBuildToolPackage(pkg, packages);
  }
}

async function testBuildToolPackage(pkg, allPackages) {
  log.section(`Testing ${pkg.name}`);

  try {
    // Initialize test project with all packages to resolve internal dependencies
    initTestProject(allPackages);
    installDependencies({ typescript: '^5.9.3', tsdown: '~0.23.0' });

    // Test 1: Can import the config
    log.info('Test 1: Importing config...');
    const config = await importFromTestEnv(pkg.packageJson.name);
    if (!config) {
      throw new Error('Config does not export a default export');
    }
    log.success('Config imported successfully');

    // Test 2: Config has expected structure
    // Note: importFromTestEnv serializes functions as '[Function]' strings
    log.info('Test 2: Verifying config structure...');
    if (
      config.createTsdownConfig !== '[Function]' ||
      config.createTsdownCliConfig !== '[Function]'
    ) {
      throw new Error(
        'tsdown config should export createTsdownConfig and createTsdownCliConfig',
      );
    }
    log.success('tsdown config structure is valid');

    // Test 3: A real build that uses the package
    log.info('Test 3: Testing config file usage...');
    testTsdownBuild(pkg);

    log.success(`✅ All tests passed for ${pkg.name}\n`);
  } catch (error) {
    log.error(`❌ Tests failed for ${pkg.name}: ${error.message}`);
    if (error.stack) {
      console.error(error.stack);
    }
    throw error;
  }
}

/**
 * Run a real tsdown build and check that the output file names match the
 * `exports` layout our packages publish (.js/.cjs/.d.ts/.d.cts)
 */
function testTsdownBuild(pkg) {
  createLibrarySources();
  createTestFile(
    'tsdown.config.ts',
    `import { createTsdownConfig } from '${pkg.name}';

export default createTsdownConfig();
`,
  );

  execInTestProject('pnpm exec tsdown', { stdio: 'inherit' });

  assertDualFormatOutput('tsdown');
}

function createLibrarySources() {
  createTestFile(
    'src/index.ts',
    `export const greet = (name: string): string => \`hello \${name}\`;
`,
  );
  createTestFile(
    'tsconfig.json',
    JSON.stringify({
      compilerOptions: {
        target: 'es2022',
        module: 'preserve',
        moduleResolution: 'bundler',
        strict: true,
        skipLibCheck: true,
      },
      include: ['src'],
    }),
  );
}

function assertDualFormatOutput(tool) {
  const expectedFiles = [
    'dist/index.js',
    'dist/index.cjs',
    'dist/index.d.ts',
    'dist/index.d.cts',
  ];
  const missingFiles = expectedFiles.filter((file) => !testFileExists(file));
  if (missingFiles.length > 0) {
    throw new Error(`${tool} build is missing: ${missingFiles.join(', ')}`);
  }
  log.success(`${tool} build emitted .js, .cjs, .d.ts and .d.cts`);
}
