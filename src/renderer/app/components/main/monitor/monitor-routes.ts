import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { StRoutes } from '@stewie/framework';
import { MonitorComponent } from './monitor.component';

export default [
  {
    path: '',
    component: MonitorComponent,
    data: {
      translateMeta: {
        title: marker('meta.monitor.title')
      }
    }
  }
] satisfies StRoutes;
