const { ipcMain } = require('electron');
const os = require('os');
const { BrowserWindow } = require('electron');
const { version } = require('../../package.json');
const aboutBruno = require('./about-bruno');
const { appDisplayName, isZhCNBuild } = require('../utils/build-info');

const text = (english, chinese) => (isZhCNBuild ? chinese : english);

const template = [
  {
    label: text('Collection', '集合'),
    submenu: [
      {
        label: text('Open Collection', '打开集合'),
        click() {
          ipcMain.emit('menu:open-collection');
        }
      },
      {
        label: text('Open Recent', '最近打开'),
        role: 'recentdocuments',
        visible: os.platform() === 'darwin',
        submenu: [
          {
            label: text('Clear Recent', '清除最近记录'),
            role: 'clearrecentdocuments'
          }
        ]
      },
      { type: 'separator' },
      {
        label: text('Quit', '退出'),
        click() {
          ipcMain.emit('main:start-quit-flow');
        }
      },
      {
        label: text('Force Quit', '强制退出'),
        click() {
          process.exit();
        }
      }
    ]
  },
  {
    label: text('Edit', '编辑'),
    submenu: [
      { label: text('Undo', '撤销'), role: 'undo' },
      { label: text('Redo', '重做'), role: 'redo' },
      { type: 'separator' },
      { label: text('Cut', '剪切'), role: 'cut' },
      { label: text('Copy', '复制'), role: 'copy' },
      { label: text('Paste', '粘贴'), role: 'paste' },
      { label: text('Select All', '全选'), role: 'selectAll' },
      { type: 'separator' },
      { label: text('Hide Bruno', `隐藏${appDisplayName}`), role: 'hide' },
      { label: text('Hide Others', '隐藏其他应用'), role: 'hideOthers' }
    ]
  },
  {
    label: text('View', '视图'),
    submenu: [
      { label: text('Toggle Developer Tools', '切换开发者工具'), role: 'toggledevtools' },
      { type: 'separator' },
      {
        label: text('Actual Size', '实际大小'),
        accelerator: 'CommandOrControl+0',
        registerAccelerator: false,
        click() {
          ipcMain.emit('menu:reset-zoom');
        }
      },
      {
        label: text('Zoom In', '放大'),
        accelerator: 'CommandOrControl+Plus',
        registerAccelerator: false,
        click() {
          ipcMain.emit('menu:zoom-in');
        }
      },
      {
        label: text('Zoom Out', '缩小'),
        accelerator: 'CommandOrControl+-',
        registerAccelerator: false,
        click() {
          ipcMain.emit('menu:zoom-out');
        }
      },
      { type: 'separator' },
      { label: text('Toggle Full Screen', '切换全屏'), role: 'togglefullscreen' }
    ]
  },
  {
    label: text('Window', '窗口'),
    role: 'window',
    submenu: [
      { label: text('Minimize', '最小化'), role: 'minimize' },
      { label: text('Close', '关闭'), role: 'close', accelerator: 'CommandOrControl+Shift+Q' }
    ]
  },
  {
    label: text('Help', '帮助'),
    role: 'help',
    submenu: [
      {
        label: text('About Bruno', `关于${appDisplayName}`),
        click: () => {
          const aboutWindow = new BrowserWindow({
            width: 350,
            height: 250,
            webPreferences: {
              nodeIntegration: false
            }
          });
          aboutWindow.removeMenu();
          aboutWindow.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(aboutBruno({ version }))}`);
        }
      },
      { label: text('Documentation', '文档'), click: () => ipcMain.emit('main:open-docs') }
    ]
  }
];

module.exports = template;
