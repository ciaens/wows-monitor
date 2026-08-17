import { inject, Injectable } from '@angular/core';
import { GameVersionApiService } from '@generated/services/game-version-api.service';
import { filterNotNull } from '@stewie/framework/common';
import { combineLatestWith, debounceTime, shareReplay } from 'rxjs/operators';
import { ELECTRON_API } from '../interfaces/electron-api.interface';
import { SettingsService } from '../settings.service';

@Injectable()
export class DirectoryService {

  private readonly settingsService = inject(SettingsService);
  private readonly electronApi = inject(ELECTRON_API);
  private readonly gameVersionApi = inject(GameVersionApiService);
  private readonly gameVersions$ = this.gameVersionApi.get().pipe(shareReplay(1));

  constructor() {
    this.settingsService.waitForInitialized()
      .then(() => {
        this.settingsService.form.selectedDirectory.$.value.pipe(
          filterNotNull(),
          debounceTime(100),
          combineLatestWith(this.gameVersions$)
        )
          .subscribe(([path, versions]) => {
            this.electronApi.actions.directoryChanged({ path, versions });
          });
      });
  }
}
