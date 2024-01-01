import { autoUpdater } from 'electron-updater';
import { isDevelopment, isPortable } from '../consts';
import { ElectronApiProxy } from '../electron-api-proxy';
import mainLogger from '../logging/setup-logging';
import { WindowManager } from '../window-manager';

const logger = mainLogger.child({
  logger: 'UpdateHandler'
});

class UpdaterLogger {
  info(message?: any): void {
    logger.info(message);
  }

  warn(message?: any) {
    logger.warn(message);
  }

  error(message?: any) {
    logger.error(message);
  }

  debug(message: string) {
    logger.debug(message);
  }
}

export async function handleUpdates(windowManager: WindowManager, apiProxy: ElectronApiProxy) {
  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = false;
  autoUpdater.channel = 'latest';
  autoUpdater.logger = new UpdaterLogger();

  if (!isPortable) {
    windowManager.windowOpened$.subscribe(async () => {
      try {
        const config = await windowManager.getConfig();
        autoUpdater.channel = config?.monitorConfig?.allowBeta ? 'beta' : 'latest';
      } catch (error) {
        logger.warn(error, 'Error when setting update channel');
      }
    });
  } else {
    logger.debug('Portable app detected');
  }


  apiProxy.actions.checkForUpdate$.subscribe(() => {
    logger.trace('checkForUpdate called');
    if (isDevelopment || isPortable) {
      apiProxy.sendEvent('updateNotAvailable', null);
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
    apiProxy.sendEvent('updateAvailable', info);
  });

  autoUpdater.on('update-not-available', (info) => {
    apiProxy.sendEvent('updateNotAvailable', info);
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

  logger.trace('Setup done');
}
