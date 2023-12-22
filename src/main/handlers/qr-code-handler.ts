import { clipboard, shell } from 'electron';
import { toDataURL } from 'qrcode';
import { ElectronApiProxy } from '../electron-api-proxy';

const cache = new Map();

export function handleQrCode(apiProxy: ElectronApiProxy) {
  apiProxy.handleFunction('createQrCode', async token => {
    if(cache.has(token))
      return cache.get(token)!;

    const dataUrl = await toDataURL(token, {
      width: 400,
      type: 'image/webp',
      errorCorrectionLevel: 'H'
    });

    clipboard.readText('selection');
    cache.set(token, dataUrl);
    return dataUrl;
  });
}
