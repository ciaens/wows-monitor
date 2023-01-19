import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { TeamWinrate } from '@generated/enums/team-winrate';
import { TeamAverageAppModel } from '@generated/models';
import { StatType } from '@generated/enums/stat-type';
import { SettingsService } from '@services/settings.service';
import { InputObservable, LocatorService } from '@stewie/framework';
import { BehaviorSubject, combineLatest, Observable, of } from 'rxjs';
import { map, startWith, switchMap } from 'rxjs/operators';

@Component({
  template: ''
})
export class TeamStatBaseComponent {

  @Input()
  @InputObservable()
  teamAverages: TeamAverageAppModel[];
  teamAverages$!: Observable<TeamAverageAppModel[]>;

  private settings = LocatorService.Injector.get(SettingsService) as SettingsService;


  soloStats$ = this.statType != null ? this.settings.form.monitorConfig.soloStats.valueChanges
    .pipe(startWith(this.settings.form.monitorConfig.soloStats.value),
      map((statsTypes: StatType[]) => statsTypes.includes(this.statType))) : of(false);

  stats$ = combineLatest([
    this.soloStats$,
    this.teamAverages$
  ]).pipe(map(([soloStats, teamAverages]) => this.getStats(teamAverages, soloStats)));

  winrates$ = combineLatest([
    this.settings.form.monitorConfig.teamWinrate.valueChanges.pipe(startWith(this.settings.form.monitorConfig.teamWinrate.value)),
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
