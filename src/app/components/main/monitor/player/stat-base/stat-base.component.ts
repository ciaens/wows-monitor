import { Component, Inject, InjectionToken, Input, Optional } from '@angular/core';
import { PlayerAppModel, StatsAppModel } from '@generated/models';
import { StatType } from '@generated/models/stat-type';
import { SettingsService } from '@services/settings.service';
import { InputObservable, LocatorService } from '@stewie/framework';
import { Observable, of,combineLatest } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

export const SHIPPLACEHOLDERTOKEN = new InjectionToken('ship-placeholder');

// noinspection AngularMissingOrInvalidDeclarationInModule
@Component({
  template: ''
})
export class StatBaseComponent {

  @Input()
  @InputObservable()
  player: PlayerAppModel;
  player$!: Observable<PlayerAppModel>;

  @Input()
  public cw: boolean;

  protected settings = LocatorService.Injector.get(SettingsService) as SettingsService;

  soloStats$ = this.statType != null ? this.settings.form.monitorConfig.soloStats.valueChanges
    .pipe(startWith(this.settings.form.monitorConfig.soloStats.value),
      map((statsTypes: StatType[]) => statsTypes.includes(this.statType))) : of(false);

  stats$ = combineLatest([
    this.player$,
    this.soloStats$
  ]).pipe(map(([player, soloStats]) => this.getStats(player, soloStats)));


  constructor(private statType: StatType, @Inject(SHIPPLACEHOLDERTOKEN) @Optional() private ship = false) {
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
