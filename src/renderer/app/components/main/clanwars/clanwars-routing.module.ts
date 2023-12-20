import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { StRoutes } from '@stewie/framework';
import { ClanwarsComponent } from './clanwars.component';
import { HistoryClanComponent } from './history/history-clan/history-clan.component';
import { HistoryClanResolver } from './history/history-clan/history-clan.resolver';
import { HistoryComponent } from './history/history.component';
import { LivefeedComponent } from './livefeed/livefeed.component';

const routes: StRoutes = [
  {
    path: '',
    component: ClanwarsComponent,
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
          clan: HistoryClanResolver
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
          clan: HistoryClanResolver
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
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ClanwarsRoutingModule {
}
