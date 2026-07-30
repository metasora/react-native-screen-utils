/**
 * Metro config for the example app.
 *
 * The example depends on the library via `file:..`. To edit library source and
 * see changes instantly, we:
 *  - watch the parent monorepo root (so `../src` changes are picked up)
 *  - ensure Metro resolves the package's `react-native` (source) entry
 */
const path = require('path');
const { getDefaultConfig } = require('react-native/metro-config');

const projectRoot = __dirname;
const libRoot = path.resolve(projectRoot, '..');

module.exports = (async () => {
  const config = await getDefaultConfig(projectRoot);

  config.watchFolders = [libRoot];
  config.resolver.nodeModulesPaths = [
    path.resolve(projectRoot, 'node_modules'),
    path.resolve(libRoot, 'node_modules'),
  ];
  config.resolver.disableHierarchicalLookup = false;

  return config;
})();
