import { Component, inject, Input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { StatType } from '@generated/enums/stat-type';
import { TeamWinrate } from '@generated/enums/team-winrate';
import { TeamAverageAppModel } from '@generated/models';
import { SettingsService } from '@services/settings.service';
import { filterNotNull, InputObservable } from '@stewie/framework';
import { combineLatest, Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  template: ''
})
export class TeamStatBaseComponent {

  private readonly settings = inject(SettingsService);

  @Input()
  @InputObservable()
  teamAverages?: TeamAverageAppModel[];
  private readonly teamAverages$!: Observable<TeamAverageAppModel[]>;

  private readonly soloStatsEnabled$ = this.statType != null
    ? this.settings.form.monitorConfig.soloStats.value$.pipe(map((statsTypes: StatType[]) => statsTypes.includes(this.statType)))
    : of(false);

  protected readonly soloStatsEnabled = toSignal(this.soloStatsEnabled$, { requireSync: true });

  private readonly stats$ = combineLatest([
    this.soloStatsEnabled$,
    this.teamAverages$.pipe(filterNotNull())
  ]).pipe(map(([soloStats, teamAverages]) => this.getStats(teamAverages, soloStats)));

  protected readonly stats = toSignal(this.stats$);

  private readonly winrates$ = combineLatest([
    this.settings.form.monitorConfig.teamWinrate.value$,
    this.stats$
  ]).pipe(map(arr => {
    const teamWinrate = arr[0] as TeamWinrate;
    const stats = arr[1] as TeamAverageAppModel;
    if (teamWinrate === TeamWinrate.Weighted) {
      return { ship: stats.weightedShipWinrate, acc: stats.weightedOverallWinrate };
    } else if (teamWinrate === TeamWinrate.Median) {
      return { ship: stats.medianShipWinrate, acc: stats.medianOverallWinrate };
    }
    return { ship: stats.shipWinrate, acc: stats.overallWinrate };
  }));

  protected readonly winrates = toSignal(this.winrates$);

  constructor(private statType: StatType) {
  }

  private getStats(teamAverages: TeamAverageAppModel[], solo: boolean) {
    if (solo) {
      return teamAverages[1];
    } else {
      return teamAverages[0];
    }
  }
}
