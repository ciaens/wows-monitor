import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { initEnumNames } from '@generated/enums/enum-names';
import { enumNameStorage } from '@stewie/framework';

import { AppModule } from './app/app.module.browser';

function bootstrap() {

  initEnumNames(enumNameStorage);

  platformBrowserDynamic([]).bootstrapModule(AppModule)
}

if (document.readyState === 'complete') {
  bootstrap();
} else {
  document.addEventListener('DOMContentLoaded', bootstrap);
}
