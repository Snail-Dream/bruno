const baseConfig = require('./electron-builder-config');

module.exports = {
  ...baseConfig,
  appId: 'com.usebruno.app.zh',
  productName: 'Bruno 中文版',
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
    artifactName: 'Bruno-zh-CN-${version}-${arch}.${ext}'
  }
};
