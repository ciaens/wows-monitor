import { Inject, Injectable, OnDestroy, Optional } from '@angular/core';
import { HistoryListRequestForm } from '@generated/forms/history-list-request.form';
import { CWMatchAppModel, HistoryListRequest } from '@generated/models';
import { ClansApiService } from '@generated/services';
import { SettingsService } from '@services/settings.service';
import { BaseListService } from '@stewie/framework';
import { Subject, takeUntil } from 'rxjs';
import { startWith } from 'rxjs/operators';


@Injectable()
export class CwHistoryListService extends BaseListService<CWMatchAppModel, HistoryListRequest, HistoryListRequestForm> implements OnDestroy {

  private unsubscribeSubject = new Subject();

  constructor(private settingsService: SettingsService,
              private clansService: ClansApiService,
              @Optional() @Inject('is-clan-scope') isClanScope?: boolean) {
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

      return form;
    }, {
      compareBeforePost: true,
      loadingStartWith: true
    });

    this.firstLazyLoad = false;

    this.form.regions.valueChanges.pipe(takeUntil(this.unsubscribeSubject))
      .subscribe(v => settingsService.form.clanWarsConfig.regions.setValue(v));
    this.form.divisions.valueChanges.pipe(takeUntil(this.unsubscribeSubject))
      .subscribe(v => settingsService.form.clanWarsConfig.divisions.setValue(v));
    this.form.leagues.valueChanges.pipe(takeUntil(this.unsubscribeSubject))
      .subscribe(v => settingsService.form.clanWarsConfig.leagues.setValue(v));
    this.form.season.valueChanges.pipe(takeUntil(this.unsubscribeSubject))
      .subscribe(v => settingsService.form.clanWarsConfig.season.setValue(v));
    this.form.clanIds.valueChanges.pipe(takeUntil(this.unsubscribeSubject))
      .subscribe(v => settingsService.form.clanWarsConfig.favClanIds.setValue(v));
    this.form.filterClanIds.valueChanges.pipe(takeUntil(this.unsubscribeSubject), startWith(this.form.filterClanIds.value))
      .subscribe(v => {
        if (v) {
          this.form.clanIds.enable({ emitEvent: false });
        } else {
          this.form.clanIds.disable({ emitEvent: false });
        }
        settingsService.form.clanWarsConfig.onlyShowFavs.setValue(v);
      });
  }

  ngOnDestroy(): void {
    this.unsubscribeSubject.next(null);
    this.unsubscribeSubject.complete();
  }
}
