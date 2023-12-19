import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { MatchHistoryDetailComponent } from '@components/main/match-history/match-history-detail/match-history-detail.component';
import { MatchHistoryDetailResolver } from '@components/main/match-history/match-history-detail/match-history-detail.resolver';
import { MatchHistoryMapsResolver } from '@components/main/match-history/match-history-maps.resolver';
import { MatchHistoryShipsResolver } from '@components/main/match-history/match-history-ships.resolver';
import { StRoutes } from '@stewie/framework';
import { MatchHistoryComponent } from './match-history.component';

const routes: StRoutes = [
  {
    path: '',
    component: MatchHistoryComponent,
    resolve: {
      maps: MatchHistoryMapsResolver,
      ships: MatchHistoryShipsResolver
    },
    data: {
      translateMeta: {
        title: marker('meta.matchHistory.title')
      }
    }
  },
  {
    path: ':id',
    component: MatchHistoryDetailComponent,
    resolve: {
      match: MatchHistoryDetailResolver
    },
    data: {
      translateMeta: {
        title: marker('meta.matchHistory.title')
      }
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MatchHistoryRoutingModule {
}
