import { Component, computed, inject, Input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { StatType } from '@generated/enums/stat-type';
import { TeamWinrate } from '@generated/enums/team-winrate';
import { TeamAverageAppModel } from '@generated/models';
import { SettingsService } from '@services/settings.service';
import { filterNotNull } from '@stewie/framework/common';
import { InputObservable } from '@shared/framework-compat';
import { combineLatest, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  template: ''
})
export class TeamStatBaseComponent {

  private readonly settingsService = inject(SettingsService);

  @Input()
  @InputObservable()
  teamAverages?: TeamAverageAppModel[];
  private readonly teamAverages$!: Observable<TeamAverageAppModel[]>;

  protected readonly soloStatsEnabled = computed(() => {
    const config = this.settingsService.monitorConfig();
    if (!config || this.statType == null)
      return false;

    return config.soloStats.includes(this.statType!);
  });


  private readonly stats$ = combineLatest([
    toObservable(this.soloStatsEnabled),
    this.teamAverages$.pipe(filterNotNull())
  ]).pipe(map(([soloStats, teamAverages]) => this.getStats(teamAverages, soloStats)));

  protected readonly stats = toSignal(this.stats$);

  private readonly winrates$ = combineLatest([
    toObservable(computed(() => this.settingsService.monitorConfig()?.teamWinrate)),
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
