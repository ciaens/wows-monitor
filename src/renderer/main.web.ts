import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { initEnumNames, storeEnumName } from '@generated/enums/enum-names';
import { GatewayStatus } from '@models/gateway-status';
import { BrowserLogger } from '@services/browser/browser-logger';
import { provideLoggerType } from '@services/interfaces/logger';
import { enumNameStorage, fromConfiguration } from '@stewie/framework';
import { AppWebModule } from './app/app.web.module';
import { IS_DESKTOP } from './app/tokens';

function bootstrap() {

  initEnumNames(enumNameStorage);
  storeEnumName(enumNameStorage, () => GatewayStatus, 'GatewayStatus');

  fromConfiguration()
    .then(providers => platformBrowserDynamic([
      ...providers,
      { provide: IS_DESKTOP, useValue: false },
      provideLoggerType(BrowserLogger)
    ])
      .bootstrapModule(AppWebModule))
    .catch(err => console.error(err));
}

if (document.readyState === 'complete') {
  bootstrap();
} else {
  document.addEventListener('DOMContentLoaded', bootstrap);
}
