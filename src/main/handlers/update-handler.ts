import { autoUpdater } from 'electron-updater';
import { isDevelopment, isPortable, isWindows } from '../consts';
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
  // Auto-update is a Windows-only feature (the renderer only triggers it there). Gate it in the
  // main process too so the IPC actions can never reach electron-updater on Linux, where the
  // deb/pacman updaters would install a package via pkexec/sudo, or in dev/portable builds.
  if (!isWindows || isPortable || isDevelopment) {
    apiProxy.actions.checkForUpdate$.subscribe(() => apiProxy.sendEvent('updateNotAvailable', null));
    apiProxy.actions.quitAndInstall$.subscribe(() => logger.warn('quitAndInstall ignored: updates are disabled on this platform/build'));
    logger.debug({ isWindows, isPortable, isDevelopment }, 'Updater disabled');
    return;
  }

  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = false;
  autoUpdater.channel = 'latest';
  autoUpdater.logger = new UpdaterLogger();

  windowManager.windowOpened$.subscribe(async () => {
    try {
      const config = await windowManager.getConfig();
      autoUpdater.channel = config?.monitorConfig?.allowBeta ? 'beta' : 'latest';
    } catch (error) {
      logger.warn(error, 'Error when setting update channel');
    }
  });


  apiProxy.actions.checkForUpdate$.subscribe(() => {
    logger.trace('checkForUpdate called');
    autoUpdater.checkForUpdates();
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
