const { spawnSync } = require('child_process');

const majorVersion = Number(process.versions.node.split('.')[0]);
const nodeOptions = [];

// Umi 3 bundles Webpack 4, whose legacy hash algorithm is disabled by OpenSSL 3.
// Node 16 does not accept this option, so only enable it for newer Node versions.
if (majorVersion >= 17) {
  nodeOptions.push('--openssl-legacy-provider');
}

const result = spawnSync(
  process.execPath,
  [...nodeOptions, require.resolve('umi/bin/umi'), ...process.argv.slice(2)],
  { stdio: 'inherit' },
);

if (result.error) {
  throw result.error;
}

process.exit(result.status === null ? 1 : result.status);
