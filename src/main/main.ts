import { app } from 'electron';
import { handleTranslations } from './handlers/translation-handler';
import paths from './paths';
import mainLogger from './setup-logging';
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

  await handleTranslations(paths.i18n, ['en'], apiProxy);
  await windowManager.openWindow();
}
