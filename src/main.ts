import { APP_BASE_HREF } from '@angular/common';
import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { environment } from '@environments/environment';
import { createStaticProviders } from '@stewie/framework';
import * as os from 'os';
import * as path from 'path';

import { AppModule } from './app/app.module.desktop';

if (environment.production) {
  enableProdMode();
}

window.addEventListener('keydown', event => {
  if (event.key === 'F11') {
    event.preventDefault();
  }
});

const staticProviders = createStaticProviders({
  isProd: environment.production,
  applicationUrl: '',
  appBaseHref: null
})

const extraStaticProviders = [
  { provide: 'fs-separator', useValue: path.sep },
  { provide: 'platform', useValue: os.platform() === 'win32' ? 'win' : 'linux' }
]



platformBrowserDynamic([...staticProviders, ...extraStaticProviders]).bootstrapModule(AppModule)
  .catch(err => console.error(err));
