import { enableProdMode, StaticProvider } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { environment } from '@environments/environment';
import { API_URL, APP_URL } from '@stewie/framework';

import { AppModule } from './app/app.module.desktop';

if (environment.production) {
  enableProdMode();
}

window.addEventListener('keydown', event => {
  if (event.key === 'F11') {
    event.preventDefault();
  }
});

const staticProviders: StaticProvider[] = [
  { provide: API_URL, useValue: environment.apiUrl },
  { provide: APP_URL, useValue: environment.appUrl }
]

platformBrowserDynamic(staticProviders).bootstrapModule(AppModule)
  .catch(err => console.error(err));
