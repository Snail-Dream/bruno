const appPackage = require('../../package.json');

// BRUNO_ZH_CN supports local development. Packaged builds store the same flag
// in package.json through electron-builder's extraMetadata option.
const isZhCNBuild = process.env.BRUNO_ZH_CN === 'true' || appPackage.brunoBuild?.zhCN === true;
const appDisplayName = isZhCNBuild ? '集成工具' : 'Bruno';

module.exports = {
  appDisplayName,
  isZhCNBuild
};
