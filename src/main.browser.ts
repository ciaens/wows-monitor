import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { createStaticProviders } from '@stewie/framework';

import { AppModule } from './app/app.module.browser';
import { environment } from './environments/environment';



if (environment.production) {
  enableProdMode();
}

const staticProviders = createStaticProviders({
  isProd: environment.production,
  applicationUrl: '',
  appBaseHref: ''
})

platformBrowserDynamic(staticProviders).bootstrapModule(AppModule)
  .catch(err => console.error(err));
