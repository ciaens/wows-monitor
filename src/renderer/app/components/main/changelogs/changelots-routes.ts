import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { StRoutes } from '@stewie/framework';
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
