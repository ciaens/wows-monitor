import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { initEnumNames } from '@generated/enums/enum-names';
import { enumNameStorage, fromConfiguration } from '@stewie/framework';
import { AppWebModule } from './app/app.web.module';


function bootstrap() {

  initEnumNames(enumNameStorage);

  fromConfiguration()
    .then(providers => platformBrowserDynamic(providers).bootstrapModule(AppWebModule))
    .catch(err => console.error(err));
}

if (document.readyState === 'complete') {
  bootstrap();
} else {
  document.addEventListener('DOMContentLoaded', bootstrap);
}
