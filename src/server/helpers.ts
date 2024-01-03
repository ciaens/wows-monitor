import { Express } from 'express';
import { readFileSync } from 'fs';
import { join, join as joinPath } from 'path';
import { CONFIGURATION_KEY } from './app-setting-keys';
import { getAppSetting } from './app-settings';

export function readJsonSync(path: string) {
  return JSON.parse(readFileSync(path, { encoding: 'utf-8' }));
}

export function mapBrowserPaths(app: Express, path?: string) {
  return joinPath(getAppSetting(app, CONFIGURATION_KEY)?.browserPath ?? 'browser', path ?? '');
}

export function readIndexHtml(folder: string) {
  return readFileSync(join(folder, 'index.html'), { encoding: 'utf-8' }).replace(
    / media="print" onload="this\.media='.+?'"(?: ngCspMedia=".+")?><noscript><link .+?><\/noscript>/g,
    '>'
  );
}

export function ignoreTLSUnauthorized() {
  const originalEmitWarning = process.emitWarning;
  process.emitWarning = (warning: any, options: any) => {
    if (warning && warning.includes && warning.includes('NODE_TLS_REJECT_UNAUTHORIZED')) {
      return;
    }
    return originalEmitWarning.call(process, warning, options);
  };

  process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '0';
}
