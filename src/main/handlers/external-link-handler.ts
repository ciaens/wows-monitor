import { shell } from 'electron';
import { ElectronApiProxy } from '../electron-api-proxy';
import { toSafeExternalUrl } from '../helper-functions/url-helpers';
import mainLogger from '../logging/setup-logging';

const logger = mainLogger.child({ logger: 'ExternalLinkHandler' });

export function handleExternalLinks(apiProxy: ElectronApiProxy) {
  apiProxy.actions.openExternalLink$.subscribe(async href => {
    // Only http(s) may reach xdg-open / the OS handler; anything else (file:, custom schemes) is dropped.
    const url = toSafeExternalUrl(href);
    if (!url) {
      logger.warn({ href }, 'Refused to open non-http(s) external link');
      return;
    }
    await shell.openExternal(url);
  });
}
