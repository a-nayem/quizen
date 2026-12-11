/** bundles src/data/quiz.js (ESM + lazy requires) into a CJS module Node can run - dev tooling only */
const fs = require('fs');
const os = require('os');
const path = require('path');
const esbuild = require('esbuild');

module.exports = function loadEngine({ seed = false } = {}) {
  const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'qz-engine-')), 'engine.cjs');
  esbuild.buildSync({
    entryPoints: [path.join(__dirname, '..', '..', 'src', 'data', 'quiz.js')],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    outfile: out,
    logLevel: 'error',
    loader: { '.js': 'jsx' },
    define: { __DEV__: 'false', 'process.env.EXPO_PUBLIC_DEV_SEED': seed ? '"1"' : '"0"' },
  });
  return require(out);
};
