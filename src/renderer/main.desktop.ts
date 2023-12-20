import { StaticProvider } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { ElectronLogger } from '@services/electron/electron-logger';
import { provideLoggerType } from '@services/interfaces/logger';
import { API_URL, APP_URL } from '@stewie/framework';
import configuration from '../../configuration/appsettings.json';
import type { ElectronApi } from '../preload/preload';
import { AppDesktopModule } from './app/app.desktop.module';
import { IS_DESKTOP, IS_WINDOWS } from './app/tokens';

window.addEventListener('keydown', event => {
  if (event.key === 'F11') {
    event.preventDefault();
  }
});

const staticProviders: StaticProvider[] = [
  { provide: API_URL, useValue: configuration.client.apiUrl },
  { provide: APP_URL, useValue: configuration.client.appUrl },
  { provide: IS_DESKTOP, useValue: true },
  provideLoggerType(ElectronLogger)
];

const api = (window as any)['electronApi'] as ElectronApi;

api.functions.isWindows()
  .then(isWindows => platformBrowserDynamic([...staticProviders, { provide: IS_WINDOWS, useValue: isWindows }])
    .bootstrapModule(AppDesktopModule))
  .catch(err => console.error(err));
