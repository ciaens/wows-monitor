import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { ClanInfoAppModel } from '@generated/models';
import { ClansApiService } from '@generated/services';
import { CwHistoryListService } from '@services/cw-history-list.service';
import { Observable } from 'rxjs';

@Injectable()
export class HistoryClanResolver implements Resolve<ClanInfoAppModel> {
  constructor(private clansService: ClansApiService) {

  }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): ClanInfoAppModel | Observable<ClanInfoAppModel> | Promise<ClanInfoAppModel> {
    return this.clansService.detail({ id: route.params.clanId, seasonId: route.params.season });
  }

}
