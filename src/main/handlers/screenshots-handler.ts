import { BrowserWindow, clipboard } from 'electron';
import { writeFile } from 'fs/promises';
import { basename, extname, join } from 'path';
import { type ScreenshotArgs } from '../../preload/models/screenshot-args';
import { ElectronApiProxy } from '../electron-api-proxy';
import mainLogger from '../logging/setup-logging';
import { WindowManager } from '../window-manager';

const logger = mainLogger.child({
  logger: 'ScreenshotHandler'
});

export function handleScreenshots(windowManager: WindowManager, apiProxy: ElectronApiProxy) {
  apiProxy.actions.takeScreenshot$.subscribe(async args => {
    await takeScreenshot(windowManager, args);
  });

  logger.trace('Setup done');
}

async function takeScreenshot(windowManager: WindowManager, args: ScreenshotArgs) {
  try {
    const window: BrowserWindow = windowManager.window;
    const result = await window.webContents.capturePage(args.rect ?? undefined);

    // The target directory comes from the persisted settings, not from the IPC payload,
    // and the file name is reduced to a plain .png base name.
    const config = await windowManager.getConfig();
    const screenshotPath = config?.monitorConfig?.screenshotPath;
    if (screenshotPath) {
      const fileName = basename(args.fileName ?? '');
      if (!fileName || extname(fileName).toLowerCase() !== '.png') {
        logger.warn({ fileName: args.fileName }, 'Refused screenshot file name');
      } else {
        const path = join(screenshotPath, fileName);
        await writeFile(path, result.toPNG());
        logger.debug({ path }, 'Screenshot saved to file');
      }
    }

    // Default clipboard: 'selection' is the X11 PRIMARY buffer on Linux, which Ctrl+V does not read.
    clipboard.writeImage(result);
  } catch (error) {
    logger.error(error, 'Error when saving screenshot');
  }
}
