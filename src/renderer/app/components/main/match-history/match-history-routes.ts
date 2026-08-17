import { marker } from '@jsverse/transloco-keys-manager/marker';
import { StRoutes } from '@stewie/framework/common';
import { MatchHistoryDetailComponent } from './match-history-detail/match-history-detail.component';
import { matchHistoryDetailResolver } from './match-history-detail/match-history-detail.resolver';
import { MatchHistoryComponent } from './match-history.component';

export default [
  {
    path: '',
    component: MatchHistoryComponent,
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
      match: matchHistoryDetailResolver
    },
    data: {
      translateMeta: {
        title: marker('meta.matchHistory.title')
      }
    }
  }
] satisfies StRoutes;
