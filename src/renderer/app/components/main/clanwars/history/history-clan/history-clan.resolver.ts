import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from '@angular/router';
import { ClanInfoAppModel } from '@generated/models';
import { ClansApiService } from '@generated/services';

export function historyClanResolver(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): ReturnType<ResolveFn<ClanInfoAppModel>> {
  return inject(ClansApiService).detail({ id: route.params['clanId'], seasonId: route.params['seasonId'] });
}
