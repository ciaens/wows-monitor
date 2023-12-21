import { BrowserWindow, clipboard } from 'electron';
import { writeFile } from 'fs/promises';
import { type ScreenshotArgs } from '../../preload/models/screenshot-args';
import { ElectronApiProxy } from '../electron-api-proxy';
import mainLogger from '../logging/setup-logging';
import { WindowManager } from '../window-manager';

const logger = mainLogger.child({
  logger: 'ScreenshotHandler'
});

export function handleScreenshots(windowManager: WindowManager, apiProxy: ElectronApiProxy) {
  apiProxy.actions.takeScreenshot$.subscribe(async args => {
    await takeScreenshot(windowManager.window, args);
  });

  logger.trace('Setup done');
}

async function takeScreenshot(window: BrowserWindow, args: ScreenshotArgs) {
  try {
    const result = await window.webContents.capturePage(args.rect ?? undefined);

    if (args.path) {
      const path = args.path + '/' + args.fileName;
      await writeFile(path, result.toPNG());
      logger.debug({ path: path }, 'Screenshot saved to file');
    }

    clipboard.writeImage(result, 'selection');
  } catch (error) {
    logger.error(error, 'Error when saving screenshot');
  }
}
