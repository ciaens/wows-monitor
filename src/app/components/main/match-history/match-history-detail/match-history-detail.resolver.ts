import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { MatchAppModel } from '@generated/models/match-app-model';
import { MatchHistoryApiService } from '@generated/services/match-history-api.service';
import { Observable } from 'rxjs';

@Injectable()
export class MatchHistoryDetailResolver implements Resolve<MatchAppModel> {

  constructor(private service: MatchHistoryApiService) {
  }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<MatchAppModel> {
    return this.service.detail({ id: +route.params.id });
  }
}
