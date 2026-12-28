import { createTsdownConfig } from '@jmlweb/tsdown-config-base';

export default createTsdownConfig({
  entry: ['src/index.ts'],
  // Same output shape as the other config packages:
  // no sourcemaps, no syntax lowering and `exports.default` in CJS
  dts: { sourcemap: false, cjsDefault: false },
  sourcemap: false,
  target: false,
  outputOptions: { exports: 'named' },
});
