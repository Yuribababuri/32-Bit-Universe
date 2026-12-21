// 32 Bit Galaxy desktop shell: loads the game and keeps itself up to date from GitHub Releases.
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const log = require('electron-log');
const { autoUpdater } = require('electron-updater');

// Run on the fast graphics card and give the game the GPU's full attention.
app.commandLine.appendSwitch('force_high_performance_gpu');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('enable-zero-copy');
app.commandLine.appendSwitch('disable-frame-rate-limit');
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('disable-background-timer-throttling');

autoUpdater.logger = log;
autoUpdater.autoDownload = true;
autoUpdater.autoInstallOnAppQuit = true;

let win;
const send = (state, info = {}) => win && !win.isDestroyed() && win.webContents.send('update', { state, ...info });

function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 800, minHeight: 560,
    backgroundColor: '#05040b', title: '32 Bit Galaxy', autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  // The solar system builder opens in its own window, so the universe keeps running behind it.
  win.webContents.setWindowOpenHandler(({ url }) => url.split(/[?#]/)[0].endsWith('/app/builder.html') ? {
    action: 'allow',
    overrideBrowserWindowOptions: {
      width: 1280, height: 800, minWidth: 800, minHeight: 560,
      backgroundColor: '#05040b', title: '32 Bit Galaxy: System builder', autoHideMenuBar: true,
      webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false }
    }
  } : { action: 'deny' });
}

autoUpdater.on('checking-for-update', () => send('checking'));
autoUpdater.on('update-available', i => send('downloading', { version: i.version }));
autoUpdater.on('update-not-available', () => send('latest'));
autoUpdater.on('download-progress', p => send('progress', { percent: Math.round(p.percent) }));
autoUpdater.on('update-downloaded', i => send('ready', { version: i.version }));
autoUpdater.on('error', e => { log.error(e); send('error') });

ipcMain.on('install-update', () => autoUpdater.quitAndInstall());

app.whenReady().then(() => {
  createWindow();
  if (app.isPackaged) {
    autoUpdater.checkForUpdates().catch(e => log.error(e));
    setInterval(() => autoUpdater.checkForUpdates().catch(e => log.error(e)), 30 * 60 * 1000);
  }
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow() });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() });
