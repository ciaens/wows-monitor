import { EnvironmentProviders, isDevMode, Provider } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideServiceWorker } from '@angular/service-worker';
import { initEnumNames, storeEnumName } from '@generated/enums/enum-names';
import { provideUpdateService } from '@interfaces/update.service';
import { GatewayStatus } from '@models/gateway-status';
import { BrowserDeviceUuidService } from '@services/browser/browser-device-uuid.service';
import { BrowserLogger } from '@services/browser/browser-logger';
import { ServiceWorkerUpdateService } from '@services/browser/service-worker-update.service';
import { provideDeviceUuidService } from '@services/device-uuid.service';
import { DummyUpdateService } from '@services/dummy-update.service';
import { provideLoggerType } from '@services/interfaces/logger';
import { provideTransloco } from '@jsverse/transloco';
import { BrowserTranslateLoader } from '@services/browser/browser-translate.loader';
import { enumNameStorage } from '@shared/framework-compat';
import { providersFromConfiguration } from '@stewie/framework/common';
import { AppWrapperComponent } from './app/app-wrapper.component';
import { IS_DESKTOP } from './app/tokens';
import { provideCommonProviders } from './common-providers';

function provideWebProviders(): (EnvironmentProviders | Provider)[] {
  return [
    { provide: IS_DESKTOP, useValue: false },
    provideCommonProviders(),
    provideTransloco({
      config: {
        availableLangs: ['en'],
        defaultLang: 'en',
        fallbackLang: 'en',
        missingHandler: { useFallbackTranslation: true, logMissingKey: isDevMode() },
        reRenderOnLangChange: false,
        prodMode: !isDevMode()
      },
      loader: BrowserTranslateLoader
    }),
    provideLoggerType(BrowserLogger),
    provideServiceWorker('/ngsw-worker.js', { enabled: !isDevMode() }),
    provideDeviceUuidService(BrowserDeviceUuidService),
    provideUpdateService(isDevMode() ? DummyUpdateService : ServiceWorkerUpdateService)
  ];
}

function bootstrap() {

  initEnumNames(enumNameStorage);
  storeEnumName(enumNameStorage, () => GatewayStatus, 'GatewayStatus');

  providersFromConfiguration()
    .then(providers =>
      bootstrapApplication(AppWrapperComponent, {
        providers: [
          ...providers,
          ...provideWebProviders()
        ]
      }))
    .catch(err => console.error(err));
}

if (document.readyState === 'complete') {
  bootstrap();
} else {
  document.addEventListener('DOMContentLoaded', bootstrap);
}
