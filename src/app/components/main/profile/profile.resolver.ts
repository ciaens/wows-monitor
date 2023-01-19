import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { ProfileAppModel } from '@generated/models';
import { ProfileApiService } from '@generated/services/profile-api.service';
import { Observable } from 'rxjs';

@Injectable()
export class ProfileResolver implements Resolve<ProfileAppModel> {

  constructor(private service: ProfileApiService) {
  }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ProfileAppModel> {
    return this.service.get();
  }
}
