import { EnvironmentProviders, isDevMode, Provider } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideServiceWorker } from '@angular/service-worker';
import { initEnumNames, storeEnumName } from '@generated/enums/enum-names';
import { GatewayStatus } from '@models/gateway-status';
import { BrowserDeviceUuidService } from '@services/browser/browser-device-uuid.service';
import { BrowserLogger } from '@services/browser/browser-logger';
import { provideDeviceUuidService } from '@services/device-uuid.service';
import { provideLoggerType } from '@services/interfaces/logger';
import { enumNameStorage, fromConfiguration, provideDefaultTranslate, SsrTranslateLoader } from '@stewie/framework';
import { AppWrapperComponent } from './app/app-wrapper.component';
import { IS_DESKTOP } from './app/tokens';
import { provideCommonProviders } from './common-providers';

function provideWebProviders(): (EnvironmentProviders | Provider)[] {
  return [
    { provide: IS_DESKTOP, useValue: false },
    provideCommonProviders(),
    provideDefaultTranslate({
      useDefaultLang: true,
      defaultLanguage: 'en',
      loader: SsrTranslateLoader
    }),
    provideLoggerType(BrowserLogger),
    provideServiceWorker('/ngsw-worker.js', { enabled: !isDevMode() }),
    provideDeviceUuidService(BrowserDeviceUuidService)
  ];
}

function bootstrap() {

  initEnumNames(enumNameStorage);
  storeEnumName(enumNameStorage, () => GatewayStatus, 'GatewayStatus');

  fromConfiguration()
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
