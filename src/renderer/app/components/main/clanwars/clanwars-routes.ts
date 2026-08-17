import { marker } from '@jsverse/transloco-keys-manager/marker';
import { CwHistoryListService } from '@services/cw-history-list.service';
import { LivefeedService } from '@services/livefeed.service';
import { StRoutes } from '@stewie/framework/common';
import { ClanwarsComponent } from './clanwars.component';
import { HistoryClanComponent } from './history/history-clan/history-clan.component';
import { historyClanResolver } from './history/history-clan/history-clan.resolver';
import { HistoryComponent } from './history/history.component';
import { LivefeedComponent } from './livefeed/livefeed.component';

export default [
  {
    path: '',
    component: ClanwarsComponent,
    providers: [CwHistoryListService],
    children: [
      {
        path: 'livefeed',
        component: LivefeedComponent,
        data: {
          translateMeta: {
            title: marker('meta.livefeed.title')
          }
        }
      },
      {
        path: ':clanId',
        component: HistoryClanComponent,
        resolve: {
          clan: historyClanResolver
        },
        data: {
          translateMeta: {
            title: marker('meta.clanwars.title')
          }
        }
      },
      {
        path: ':clanId/:seasonId',
        component: HistoryClanComponent,
        resolve: {
          clan: historyClanResolver
        },
        data: {
          translateMeta: {
            title: marker('meta.clanwars.title')
          }
        }
      },
      {
        path: '',
        component: HistoryComponent,
        data: {
          translateMeta: {
            title: marker('meta.clanwars.title')
          }
        }
      }
    ]
  }
] satisfies StRoutes;
