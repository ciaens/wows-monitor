import { clipboard } from 'electron';
import { ElectronApiProxy } from '../electron-api-proxy';

export function handleClipboard(apiProxy: ElectronApiProxy) {
  apiProxy.actions.copyToClipboard$.subscribe(text => {
    clipboard.writeText(text)
  });
}
