import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { StRoutes } from '@stewie/framework';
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
