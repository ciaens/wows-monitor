import { StaticProvider } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { API_URL, APP_URL } from '@stewie/framework';
import { AppDesktopModule } from './app/app.desktop.module';


window.addEventListener('keydown', event => {
  if (event.key === 'F11') {
    event.preventDefault();
  }
});

const staticProviders: StaticProvider[] = [
  { provide: API_URL, useValue: '' },
  { provide: APP_URL, useValue: '' }
]

platformBrowserDynamic(staticProviders).bootstrapModule(AppDesktopModule)
  .catch(err => console.error(err));
