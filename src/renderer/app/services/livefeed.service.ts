import { inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { GatewayService } from '@services/gateway.service';
import { SettingsService } from '@services/settings.service';
import { MESSAGING } from '@stewie/framework/common';
import { combineLatest } from 'rxjs';
import { LivefeedAppModel } from '../generated/models';
import { messagingKeys } from '../messaging-keys';

@Injectable()
export class LivefeedService {

  private readonly messaging = inject(MESSAGING);
  private readonly settingsService = inject(SettingsService);
  private readonly gateway = inject(GatewayService);

  private readonly _items = signal<LivefeedAppModel[]>([]);

  readonly items = this._items.asReadonly();
  readonly form = this.settingsService.form.livefeedConfig;

  constructor() {
    this.form.liveUpdate.$.value.pipe(takeUntilDestroyed()).subscribe(value => {
      if (value) {
        this.form.notification.enable();
      } else {
        this.form.notification.disable();
      }
      this.gateway.sendSettings({ liveUpdate: value! });
    });

    combineLatest([this.form.liveUpdate.$.value, this.form.notification.$.value]).pipe(takeUntilDestroyed())
      .subscribe(([liveUpdate, notification]) => {
        if (!liveUpdate || !notification) {
          this.form.notificationFavsOnly.disable();
        } else {
          this.form.notificationFavsOnly.enable();
        }
      });

    this.gateway.livefeedUpdate$.pipe(takeUntilDestroyed()).subscribe(items => this.addItems(items));
  }


  private addItems(items: LivefeedAppModel[]) {
    if (items.length < 0) {
      return;
    }
    const livefeedConfig = this.settingsService.form.livefeedConfig.value;
    const clanwarsConfig = this.settingsService.form.clanWarsConfig.value;

    if (clanwarsConfig.onlyShowFavs && clanwarsConfig.favClanIds) {
      items = items.filter(item => clanwarsConfig.favClanIds.includes(item.winnerClanId!) || clanwarsConfig.favClanIds.includes(item.looserClanId!));
    } else {
      if (clanwarsConfig.divisions.length > 0) {
        items = items.filter(item => clanwarsConfig.divisions.includes(item.winnerDivision!) || clanwarsConfig.divisions.includes(item.looserDivision!));
      }

      if (clanwarsConfig.leagues.length > 0) {
        items = items.filter(item => clanwarsConfig.leagues.includes(item.winnerLeague!) || clanwarsConfig.leagues.includes(item.looserLeague!));
      }

      if (clanwarsConfig.regions.length > 0) {
        items = items.filter(item => clanwarsConfig.regions.includes(item.winnerRegion!) || clanwarsConfig.regions.includes(item.looserRegion!));
      }
    }

    if (livefeedConfig.notification) {
      let count = items.length;
      if (livefeedConfig.notificationFavsOnly) {
        count = items.filter(item => clanwarsConfig.favClanIds.includes(item.winnerClanId!) || clanwarsConfig.favClanIds.includes(item.looserClanId!)).length;
      }
      if (count > 0) {
        this.messaging.success(messagingKeys.cwFeedUpdated, 1500);
      }
    }

    const _items = this._items();
    const newLength = _items.length + items.length;
    if (newLength >= livefeedConfig.entries!) {
      const toDelete = newLength - livefeedConfig.entries!;
      _items.splice(livefeedConfig.entries!, toDelete);
    }

    _items.unshift(...items);
    this._items.set([..._items]);
  }
}
