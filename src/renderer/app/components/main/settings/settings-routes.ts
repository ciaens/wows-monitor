import { marker } from '@jsverse/transloco-keys-manager/marker';
import { StRoutes } from '@stewie/framework/common';
import { SettingsComponent } from './settings.component';

export default [
  {
    path: '',
    component: SettingsComponent,
    data: {
      translateMeta: {
        title: marker('meta.settings.title')
      }
    }
  }
] satisfies StRoutes;
