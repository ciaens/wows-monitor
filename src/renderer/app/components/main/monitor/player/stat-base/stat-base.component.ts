import { Component, computed, Inject, inject, Input, Optional } from '@angular/core';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { StatType } from '@generated/enums/stat-type';
import { PlayerAppModel } from '@generated/models';
import { SettingsService } from '@services/settings.service';
import { filterNotNull } from '@stewie/framework/common';
import { InputObservable } from '@shared/framework-compat';
import { combineLatest, Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

// noinspection AngularMissingOrInvalidDeclarationInModule
@Component({
  template: ''
})
export class StatBaseComponent {

  protected settingsService = inject(SettingsService);

  @Input({ required: true })
  @InputObservable()
  player!: PlayerAppModel;
  player$!: Observable<PlayerAppModel>;

  @Input()
  cw: boolean = false;

  protected readonly soloStatsEnabled = computed(() => {
    const config = this.settingsService.monitorConfig();
    if (!config || this.statType == null)
      return false;

    return config.soloStats.includes(this.statType!);
  });

  private readonly stats$ = combineLatest([
    this.player$.pipe(filterNotNull()),
    toObservable(this.soloStatsEnabled)
  ]).pipe(map(([player, soloStats]) => this.getStats(player, soloStats)));

  protected readonly stats = toSignal(this.stats$);

  constructor(private statType: StatType | null,
              @Inject('placeholder') @Optional() private ship = false) {
  }

  private getStats(player: PlayerAppModel, solo: boolean) {
    if (this.ship && solo) {
      return player.soloShipStats;
    } else if (this.ship && !solo) {
      return player.shipStats;
    } else if (!this.ship && solo) {
      return player.soloOverallStats;
    } else {
      return player.overallStats;
    }
  }
}
