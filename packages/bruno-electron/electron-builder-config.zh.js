const baseConfig = require('./electron-builder-config');

module.exports = {
  ...baseConfig,
  appId: 'com.usebruno.app.zh',
  productName: '集成工具',
  extraMetadata: {
    ...baseConfig.extraMetadata,
    brunoBuild: {
      ...baseConfig.extraMetadata?.brunoBuild,
      zhCN: true
    }
  },
  afterSign: undefined,
  directories: {
    ...baseConfig.directories,
    output: 'out/zh-cn'
  },
  mac: {
    ...baseConfig.mac,
    identity: null,
    hardenedRuntime: false,
    notarize: false,
    protocols: [],
    artifactName: '集成工具-${version}-${arch}.${ext}'
  }
};
