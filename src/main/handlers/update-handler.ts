import { autoUpdater } from 'electron-updater';
import { isDevelopment } from '../consts';
import { ElectronApiProxy } from '../electron-api-proxy';
import mainLogger from '../setup-logging';
import { WindowManager } from '../window-manager';

const logger = mainLogger.child({
  logger: 'UpdateHandler'
});

export class UpdateHandler {

  constructor(private windowManager: WindowManager,
              private apiProxy: ElectronApiProxy) {
    autoUpdater.autoDownload = false;
    autoUpdater.autoInstallOnAppQuit = false;
  }

  async initialize() {
    const config = await this.windowManager.getConfig();
    autoUpdater.channel = config.monitorConfig?.allowBeta ? 'beta' : 'latest';

    const isPortable = process.env.PORTABLE_EXECUTABLE_DIR != null;
    logger.debug('Portable app detected');

    this.apiProxy.actions.checkForUpdate$.subscribe(() => {
      logger.trace('checkForUpdate called');
      if (isDevelopment || isPortable) {
        this.apiProxy.sendEvent('updateNotAvailable');
      } else {
        autoUpdater.checkForUpdates();
      }
    });

    this.apiProxy.actions.quitAndInstall$.subscribe(() => {
      logger.trace('quitAndInstall called');
      autoUpdater.downloadUpdate();
    });

    autoUpdater.on('checking-for-update', () => {
      this.apiProxy.sendEvent('checkingForUpdate');
    });

    autoUpdater.on('update-available', (info) => {
      this.apiProxy.sendEvent('updateAvailable');
    });

    autoUpdater.on('update-not-available', (info) => {
      this.apiProxy.sendEvent('updateNotAvailable');
    });

    autoUpdater.on('error', (err) => {
      this.apiProxy.sendEvent('updateError', err);
    });

    autoUpdater.on('download-progress', (progress) => {
      this.apiProxy.sendEvent('downloadProgress', progress);
    });

    autoUpdater.on('update-downloaded', (info) => {
      this.apiProxy.sendEvent('updateDownloaded', info);
      autoUpdater.quitAndInstall();
    });
  }
}
