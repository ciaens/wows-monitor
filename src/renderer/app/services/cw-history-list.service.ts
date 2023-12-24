import { Inject, inject, Injectable, InjectionToken, Optional } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HistoryListRequestForm } from '@generated/forms/history-list-request.form';
import { CWMatchAppModel, HistoryListRequest } from '@generated/models';
import { ClansApiService } from '@generated/services';
import { SettingsService } from '@services/settings.service';
import { BaseListService } from '@stewie/framework';
import { startWith } from 'rxjs/operators';

export const IS_CLAN_HISTORY_DETAIL = new InjectionToken<boolean>('IS_CLAN_HISTORY_DETAIL')

@Injectable()
export class CwHistoryListService extends BaseListService<CWMatchAppModel, HistoryListRequest, HistoryListRequestForm> {

  constructor(settingsService: SettingsService,
              clansApi: ClansApiService,
              @Optional() @Inject(IS_CLAN_HISTORY_DETAIL) isDetail: boolean) {
    super(request => clansApi.history({ body: request }), () => {
      return new HistoryListRequestForm(HistoryListRequest.create({
        pageSize: 25,
        regions: settingsService.form.clanWarsConfig.regions.value,
        divisions: settingsService.form.clanWarsConfig.divisions.value,
        leagues: settingsService.form.clanWarsConfig.leagues.value,
        season: settingsService.form.clanWarsConfig.season.value,
        clanIds: settingsService.form.clanWarsConfig.favClanIds.value,
        filterClanIds: settingsService.form.clanWarsConfig.onlyShowFavs.value ?? false
      }));
    }, {
      compareBeforePost: true,
      loadingStartWith: true,
      initialLoad: false
    });

    if(isDetail)
      return;

    this.form.regions.valueChanges.pipe(takeUntilDestroyed())
      .subscribe(v => settingsService.form.clanWarsConfig.regions.setValue(v!));

    this.form.divisions.valueChanges.pipe(takeUntilDestroyed())
      .subscribe(v => settingsService.form.clanWarsConfig.divisions.setValue(v!));

    this.form.leagues.valueChanges.pipe(takeUntilDestroyed())
      .subscribe(v => settingsService.form.clanWarsConfig.leagues.setValue(v!));

    this.form.season.valueChanges.pipe(takeUntilDestroyed())
      .subscribe(v => settingsService.form.clanWarsConfig.season.setValue(v));

    this.form.clanIds.valueChanges.pipe(takeUntilDestroyed())
      .subscribe(v => settingsService.form.clanWarsConfig.favClanIds.setValue(v!));

    this.form.filterClanIds.valueChanges.pipe(takeUntilDestroyed(), startWith(this.form.filterClanIds.value))
      .subscribe(v => {
        if (v) {
          this.form.clanIds.enable({ emitEvent: false });
        } else {
          this.form.clanIds.disable({ emitEvent: false });
        }
        settingsService.form.clanWarsConfig.onlyShowFavs.setValue(v);
      });
  }
}
