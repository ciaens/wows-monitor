import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { StRoutes } from '@stewie/framework';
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
