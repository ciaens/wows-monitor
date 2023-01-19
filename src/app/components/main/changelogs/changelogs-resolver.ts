import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { ChangelogAppModel } from '@generated/models';
import { ChangelogApiService } from '@generated/services';
import { SettingsService } from '@services/settings.service';
import { Observable } from 'rxjs';

@Injectable()
export class ChangelogsResolver implements Resolve<ChangelogAppModel[]> {

  constructor(private changelogService: ChangelogApiService, private settingsService: SettingsService) {
  }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ChangelogAppModel[]> {
    return this.changelogService.list(this.settingsService.form.monitorConfig.allowBeta.value ? { channel: 'beta' } : null);
  }
}
