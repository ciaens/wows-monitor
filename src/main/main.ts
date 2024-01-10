import { app } from 'electron';
import { machineIdSync } from 'node-machine-id';
import { isPortable, isWindows } from './consts';
import { handleClipboard } from './handlers/clipboard-handler';
import { DirectoryHandler } from './handlers/directory-handler';
import { handleExternalLinks } from './handlers/external-link-handler';
import { handleFileSystem } from './handlers/file-system-handler';
import { handleLogging } from './handlers/logging-handler';
import { handleQrCode } from './handlers/qr-code-handler';
import { handleScreenshots } from './handlers/screenshots-handler';
import { handleTranslations } from './handlers/translation-handler';
import { handleUpdates } from './handlers/update-handler';
import mainLogger from './logging/setup-logging';
import { WindowManager } from './window-manager';

const logger = mainLogger.child({
  logger: 'bootstrap'
});

app.commandLine.appendSwitch('lang', 'en-US');
app.setAppUserModelId('com.wows-monitor.app');

export async function bootstrap() {
  try {
    app.whenReady()
      .then(() => bootstrapInternal())
      .catch(error => {
        logger.error(error, 'Error during app ready handler');
      });

  } catch (error) {
    logger.error(error, 'Error during app bootstrapping');
    app.exit();
  }

}

async function bootstrapInternal() {
  const windowManager = new WindowManager();
  const apiProxy = await windowManager.createWindow();
  const directoryHandler = new DirectoryHandler(apiProxy, windowManager);
  apiProxy.handleFunction('getEnvState', async () => ({ isWindows, isPortable }));
  apiProxy.handleFunction('getDeviceId', async () => machineIdSync(true));

  handleLogging(apiProxy);

  await handleUpdates(windowManager, apiProxy);
  await handleTranslations(['en'], apiProxy);
  handleScreenshots(windowManager, apiProxy);
  handleFileSystem(windowManager, apiProxy);
  handleQrCode(apiProxy);
  handleExternalLinks(apiProxy);
  handleClipboard(apiProxy);

  await windowManager.openWindow();
}
