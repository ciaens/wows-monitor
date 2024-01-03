import { Component, Inject, inject, Input, Optional } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { StatType } from '@generated/enums/stat-type';
import { PlayerAppModel } from '@generated/models';
import { SettingsService } from '@services/settings.service';
import { filterNotNull, InputObservable } from '@stewie/framework';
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

  private readonly soloStatsEnabled$ = this.statType != null ? this.settingsService.form.monitorConfig.soloStats.value$
    .pipe(map((statsTypes: StatType[]) => statsTypes.includes(this.statType!))) : of(false);

  protected readonly soloStatsEnabled = toSignal(this.soloStatsEnabled$, { requireSync: true });

  private readonly stats$ = combineLatest([
    this.player$.pipe(filterNotNull()),
    this.soloStatsEnabled$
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
