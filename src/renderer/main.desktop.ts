import { EnvironmentProviders, isDevMode, Provider } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { initEnumNames, storeEnumName } from '@generated/enums/enum-names';
import { provideUpdateService } from '@interfaces/update.service';
import { GatewayStatus } from '@models/gateway-status';
import { provideDeviceUuidService } from '@services/device-uuid.service';
import { DummyUpdateService } from '@services/dummy-update.service';
import { ElectronApiService } from '@services/electron/electron-api.service';
import { ElectronDeviceUuidService } from '@services/electron/electron-device-uuid.service';
import { ElectronLogger } from '@services/electron/electron-logger';
import { ElectronTranslateLoader } from '@services/electron/electron-translate.loader';
import { ElectronUpdateService } from '@services/electron/electron-update.service';
import { ScreenshotService } from '@services/electron/screenshot.service';
import { provideElectronApi } from '@services/interfaces/electron-api.interface';
import { provideLoggerType } from '@services/interfaces/logger';
import { StatsService } from '@services/stats.service';
import { provideTransloco } from '@jsverse/transloco';
import { enumNameStorage } from '@shared/framework-compat';
import { API_URL, APP_URL } from '@stewie/framework/common';
import configuration from '../../configuration/appsettings.json';
import type { ElectronApi } from '../preload/preload';
import { AppWrapperComponent } from './app/app-wrapper.component';
import { IS_DESKTOP, IS_PORTABLE, IS_WINDOWS } from './app/tokens';
import { provideCommonProviders } from './common-providers';

function provideDesktopProviders(isWindows: boolean, isPortable: boolean): (EnvironmentProviders | Provider)[] {
  return [
    { provide: API_URL, useValue: configuration.client.apiUrl },
    { provide: APP_URL, useValue: configuration.client.appUrl },
    { provide: IS_DESKTOP, useValue: true },
    { provide: IS_WINDOWS, useValue: isWindows },
    { provide: IS_PORTABLE, useValue: isPortable },
    provideCommonProviders(),
    provideLoggerType(ElectronLogger),
    provideTransloco({
      config: {
        availableLangs: ['en'],
        defaultLang: 'en',
        fallbackLang: 'en',
        missingHandler: { useFallbackTranslation: true, logMissingKey: isDevMode() },
        reRenderOnLangChange: false,
        prodMode: !isDevMode()
      },
      loader: ElectronTranslateLoader
    }),
    provideElectronApi(ElectronApiService),
    provideDeviceUuidService(ElectronDeviceUuidService),
    ScreenshotService,
    StatsService,
    provideUpdateService(isDevMode() ? DummyUpdateService : ElectronUpdateService)
  ];
}

initEnumNames(enumNameStorage);
storeEnumName(enumNameStorage, () => GatewayStatus, 'GatewayStatus');

window.addEventListener('keydown', event => {
  if (event.key === 'F11') {
    event.preventDefault();
  }
});

const api = (window as any)['electronApi'] as ElectronApi;

api.functions.getEnvState()
  .then(({ isWindows, isPortable }) => bootstrapApplication(AppWrapperComponent, {
    providers: provideDesktopProviders(isWindows, isPortable)
  }))
  .catch(err => api.actions.log({
    level: 'fatal',
    source: 'App Bootstrap',
    error: err,
    message: ['App failed to bootstrap']
  }));
