import { marker } from '@jsverse/transloco-keys-manager/marker';
import { StRoutes } from '@stewie/framework/common';
import { changelogsResolver } from './changelogs-resolver';
import { ChangelogsComponent } from './changelogs.component';

export default [
  {
    path: '',
    component: ChangelogsComponent,
    resolve: {
      changelogs: changelogsResolver
    },
    data: {
      translateMeta: {
        title: marker('meta.changelogs.title')
      }
    }
  }
] satisfies StRoutes;
