import { DirectoryService } from '@services/electron/directory.service';
import { StRoute } from '@stewie/framework';
import { MainComponent } from './main.component';

export default [
  {
    path: '',
    component: MainComponent,
    providers: [DirectoryService],
    children: [
      // {
      //   path: '',
      //   loadChildren: () => import('./monitor/monitor.module').then(m => m.MonitorModule)
      // },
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
      // {
      //   path: 'configtool',
      //   loadChildren: () => import('./configtool/configtool.module').then(m => m.ConfigtoolModule)
      // },
      {
        path: 'clanwars',
        loadChildren: () => import('./clanwars/clanwars-routes')
      }
      // {
      //   path: 'profile',
      //   canActivate: [authGuardFn],
      //   loadChildren: () => import('./profile/profile.module').then(m => m.ProfileModule)
      // },
      // {
      //   path: 'match-history',
      //   loadChildren: () => import('./match-history/match-history.module').then(m => m.MatchHistoryModule),
      //   canActivate: [authGuardFn],
      // }
    ]
  }
] satisfies StRoute[];
