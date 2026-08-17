import { marker } from '@jsverse/transloco-keys-manager/marker';
import { StRoutes } from '@stewie/framework/common';
import { AboutComponent } from './about.component';

export default [
  {
    path: '',
    component: AboutComponent,
    data: {
      translateMeta: {
        title: marker('meta.about.title')
      }
    }
  }
] satisfies StRoutes;
