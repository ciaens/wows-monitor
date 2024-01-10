import { inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ChangelogApiService } from '@generated/services/changelog-api.service';
import { shareReplay } from 'rxjs/operators';
import { SettingsService } from './settings.service';

export class ChangelogService {

  private readonly changelogApi = inject(ChangelogApiService);
  private readonly settingsService = inject(SettingsService);

  readonly latestChangelog$ = this.changelogApi
    .latest(this.settingsService.form.monitorConfig.allowBeta.value ? { channel: 'beta' } : {})
    .pipe(shareReplay(1));

  readonly latestChangelog = toSignal(this.latestChangelog$);
}
