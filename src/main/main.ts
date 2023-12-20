import { app, BrowserWindow } from 'electron';
import * as path from 'path';
import { ElectronApiProxy } from './electron-api-proxy';
import { isDevelopment } from './functions';
import { handleTranslations } from './handlers/translation.handler';
import paths from './paths';

function createWindow(){
  return new BrowserWindow({
    show: false,
    width: 1024,
    height: 728,
    // icon: getAssetPath('icon.png'),
    webPreferences: {
      preload: path.join(__dirname, paths.preloadJs)
    },
  });
}

async function openWindow(window: BrowserWindow){
  await window.loadURL(paths.html);
  window.show();

  if(isDevelopment())
    window.webContents.openDevTools();
}

export function bootstrap() {
  app.on('ready', async () => {
    const mainWindow = createWindow();
    const api = new ElectronApiProxy(mainWindow);

    await handleTranslations(path.join(__dirname, paths.i18n), ['en'], api)
    await openWindow(mainWindow);
  });
}
