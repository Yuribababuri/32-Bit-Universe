// Shows a small in-game banner when a new version has downloaded.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('galaxyUpdater', { install: () => ipcRenderer.send('install-update') });
ipcRenderer.on('update', (_e, u) => {
  const show = (text, btn) => {
    let el = document.getElementById('upd');
    if (!el) {
      el = document.createElement('div'); el.id = 'upd';
      el.style.cssText = 'position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:99;background:rgba(10,11,26,.92);border:2px solid #6f8fff;padding:8px 12px;font:14px "Pixelify Sans",monospace;color:#eef0ff;display:flex;gap:10px;align-items:center';
      document.body.appendChild(el);
    }
    el.textContent = text;
    if (btn) { const b = document.createElement('button'); b.textContent = 'Restart now'; b.style.minHeight = '32px'; b.onclick = () => ipcRenderer.send('install-update'); el.appendChild(b) }
  };
  if (u.state === 'downloading') show('Downloading update ' + u.version + '…');
  else if (u.state === 'progress') show('Downloading update… ' + u.percent + '%');
  else if (u.state === 'ready') show('Version ' + u.version + ' is ready. It installs when you quit.', true);
});
