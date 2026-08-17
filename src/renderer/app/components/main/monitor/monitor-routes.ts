import { marker } from '@jsverse/transloco-keys-manager/marker';
import { StRoutes } from '@stewie/framework/common';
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
