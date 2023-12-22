import { shell } from 'electron';
import { ElectronApiProxy } from '../electron-api-proxy';

export function handleExternalLinks(apiProxy: ElectronApiProxy) {
  apiProxy.actions.openExternalLink$.subscribe(async href => {
    await shell.openExternal(href);
  });
}
