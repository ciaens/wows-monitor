import { DirectoryService } from '@services/electron/directory.service';
import { StRoute } from '@stewie/framework/common';
import { authGuard } from '@stewie/framework/auth';
import { MainComponent } from './main.component';

export default [
  {
    path: '',
    component: MainComponent,
    providers: [DirectoryService],
    children: [
      {
        path: '',
        loadChildren: () => import('./monitor/monitor-routes')
      },
      {
        path: 'changelogs',
        loadChildren: () => import('./changelogs/changelots-routes')
      },
      {
        path: 'settings',
        loadChildren: () => import('./settings/settings-routes')
      },
      {
        path: 'about',
        loadChildren: () => import('./about/about-routes')
      },
      {
        path: 'clanwars',
        loadChildren: () => import('./clanwars/clanwars-routes')
      },
      {
        path: 'profile',
        canActivate: [authGuard],
        loadChildren: () => import('./profile/profile-routes')
      },
      {
        path: 'match-history',
        loadChildren: () => import('./match-history/match-history-routes'),
        canActivate: [authGuard]
      }
    ]
  }
] satisfies StRoute[];
