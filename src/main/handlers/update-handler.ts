import { autoUpdater } from 'electron-updater';
import { isDevelopment } from '../consts';
import { ElectronApiProxy } from '../electron-api-proxy';
import mainLogger from '../setup-logging';
import { WindowManager } from '../window-manager';

const logger = mainLogger.child({
  logger: 'UpdateHandler'
});

export async function handleUpdates(windowManager: WindowManager, apiProxy: ElectronApiProxy) {
  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = false;

  const config = await windowManager.getConfig();
  autoUpdater.channel = config.monitorConfig?.allowBeta ? 'beta' : 'latest';

  const isPortable = process.env.PORTABLE_EXECUTABLE_DIR != null;
  logger.debug('Portable app detected');

  apiProxy.actions.checkForUpdate$.subscribe(() => {
    logger.trace('checkForUpdate called');
    if (isDevelopment || isPortable) {
      apiProxy.sendEvent('updateNotAvailable');
    } else {
      autoUpdater.checkForUpdates();
    }
  });

  apiProxy.actions.quitAndInstall$.subscribe(() => {
    logger.trace('quitAndInstall called');
    autoUpdater.downloadUpdate();
  });

  autoUpdater.on('checking-for-update', () => {
    apiProxy.sendEvent('checkingForUpdate');
  });

  autoUpdater.on('update-available', (info) => {
    apiProxy.sendEvent('updateAvailable');
  });

  autoUpdater.on('update-not-available', (info) => {
    apiProxy.sendEvent('updateNotAvailable');
  });

  autoUpdater.on('error', (err) => {
    apiProxy.sendEvent('updateError', err);
  });

  autoUpdater.on('download-progress', (progress) => {
    apiProxy.sendEvent('downloadProgress', progress);
  });

  autoUpdater.on('update-downloaded', (info) => {
    apiProxy.sendEvent('updateDownloaded', info);
    autoUpdater.quitAndInstall();
  });
}
