import { dialog } from 'electron';
import { ElectronApiProxy } from '../electron-api-proxy';
import { WindowManager } from '../window-manager';

export function handleFileSystem(windowManager: WindowManager, apiProxy: ElectronApiProxy) {

  apiProxy.handleFunction('openFileDialog', async options => {
    return await dialog.showOpenDialog(windowManager.window, options);
  })
}
