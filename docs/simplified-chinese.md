# 简体中文界面说明

本分支提供 Bruno 的非官方简体中文界面，并保留官方中文之外的功能行为不变。

## 实现方式

- `packages/bruno-app/src/i18n-zh/`：渲染进程的运行时词典。对界面文本、`placeholder`、`title` 和 `aria-label` 做完整字符串匹配翻译。
- `packages/bruno-app/src/i18n/translation/zh-CN.json`：接入现有 `i18next` 的中文资源。
- `packages/bruno-electron/src/app/menu-template.js`：Electron 顶部菜单中文化。
- `packages/bruno-electron/electron-builder-config.zh.js`：构建独立应用 `集成工具.app`，使用 `com.usebruno.app.zh`，不注册 `bruno://` 协议。

编辑器、响应正文、代码块、表格数据以及用户创建的集合、请求、环境和工作区名称不会被替换。应用更名后仍沿用 `~/Library/Application Support/Bruno 中文版` 作为内部数据目录，避免已有集合和设置丢失，也不会覆盖官方 Bruno 的设置。

## 本地开发

```bash
nvm use
npm run setup
npm run dev:zh
```

## macOS 构建

```bash
nvm use
npm run setup
npm run build:electron:mac:zh
```

产物位于：

```text
packages/bruno-electron/out/zh-cn/mac-arm64/集成工具.app
```

构建脚本会在构建完成后执行本地 ad-hoc 签名。该版本没有 Apple Developer ID 签名和公证，只适合本机使用或自建分发。

如果 Electron 下载超时，可以临时使用镜像：

```bash
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ \
  npm run dist:mac:zh --workspace=packages/bruno-electron
```

## 维护

新增或修正词条时，优先编辑 `packages/bruno-app/src/i18n-zh/dict.js`。`dict-all.js` 是已整理的大批量词条，同一英文原文以 `dict.js` 为准。修改渲染层逻辑后运行：

```bash
npm test --workspace=packages/bruno-app -- src/i18n-zh --runInBand
```

## 已知限制

- 运行时替换依赖界面结构和文本内容；Bruno 升级后需要重新检查新增页面和新词条。
- 原生系统对话框、第三方内容以及动态拼接句子可能仍显示英文。
- 当前打包脚本只生成 macOS Apple Silicon 的未公证 `.app`。

## 词条来源

初始词条和翻译模块结构参考 [qq3229311585-jpg/bruno-zh-cn](https://github.com/qq3229311585-jpg/bruno-zh-cn)（MIT），并在本分支中继续整理和维护。
