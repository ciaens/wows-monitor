import { dialog } from 'electron';
import { ElectronApiProxy } from '../electron-api-proxy';
import mainLogger from '../logging/setup-logging';
import { WindowManager } from '../window-manager';

const logger = mainLogger.child({ logger: 'FileSystemHandler' });

export function handleFileSystem(windowManager: WindowManager, apiProxy: ElectronApiProxy) {

  apiProxy.handleFunction('openFileDialog', async options => {
    return await dialog.showOpenDialog(windowManager.window, options);
  });

  logger.trace('Setup done');
}
