import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
import { MatchAppModel } from '@generated/models/match-app-model';
import { MatchHistoryApiService } from '@generated/services/match-history-api.service';

export function matchHistoryDetailResolver(route: ActivatedRouteSnapshot): ReturnType<ResolveFn<MatchAppModel>> {
  return inject(MatchHistoryApiService).detail({ id: +route.params['id'] });
}
