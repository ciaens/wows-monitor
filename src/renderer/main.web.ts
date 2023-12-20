import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { initEnumNames } from '@generated/enums/enum-names';
import { enumNameStorage } from '@stewie/framework';
import { AppWebModule } from './app/app.web.module';


function bootstrap() {

  initEnumNames(enumNameStorage);

  platformBrowserDynamic([]).bootstrapModule(AppWebModule);
}

if (document.readyState === 'complete') {
  bootstrap();
} else {
  document.addEventListener('DOMContentLoaded', bootstrap);
}
