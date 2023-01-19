import { Injectable } from '@angular/core';
import { HistoryListRequestForm } from '@generated/forms/history-list-request.form';
import { CWMatchAppModel, HistoryListRequest } from '@generated/models';
import { ClansApiService } from '@generated/services';
import { SettingsService } from '@services/settings.service';
import { BaseListService } from '@stewie/framework';
import { startWith } from 'rxjs/operators';

@Injectable()
export class CwHistoryListService extends BaseListService<CWMatchAppModel, HistoryListRequest, HistoryListRequestForm> {

  constructor(private settingsService: SettingsService,
              private clansService: ClansApiService) {
    super(request => clansService.history({ body: request }), () => {
      const form = new HistoryListRequestForm(HistoryListRequest.create({
        pageSize: 25,
        regions: settingsService.form.clanWarsConfig.regions.value,
        divisions: settingsService.form.clanWarsConfig.divisions.value,
        leagues: settingsService.form.clanWarsConfig.leagues.value,
        season: settingsService.form.clanWarsConfig.season.value,
        clanIds: settingsService.form.clanWarsConfig.favClanIds.value,
        filterClanIds: settingsService.form.clanWarsConfig.onlyShowFavs.value
      }));

      form.regions.valueChanges.subscribe(v => settingsService.form.clanWarsConfig.regions.setValue(v));
      form.divisions.valueChanges.subscribe(v => settingsService.form.clanWarsConfig.divisions.setValue(v));
      form.leagues.valueChanges.subscribe(v => settingsService.form.clanWarsConfig.leagues.setValue(v));
      form.season.valueChanges.subscribe(v => settingsService.form.clanWarsConfig.season.setValue(v));
      form.clanIds.valueChanges.subscribe(v => settingsService.form.clanWarsConfig.favClanIds.setValue(v));
      form.filterClanIds.valueChanges.pipe(startWith(form.filterClanIds.value)).subscribe(v => {
        if (v) {
          form.clanIds.enable({ emitEvent: false });
        } else {
          form.clanIds.disable({ emitEvent: false });
        }
        settingsService.form.clanWarsConfig.onlyShowFavs.setValue(v);
      });

      return form;
    }, {
      compareBeforePost: true
    });

    this.firstLazyLoad = false;
  }
}
