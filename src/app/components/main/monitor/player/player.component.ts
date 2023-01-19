import { Component, ElementRef, EventEmitter, Input, Optional, Output, SecurityContext } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { PlayerBackgrounds } from '@generated/enums/player-backgrounds';
import { PlayerBackgroundsMode } from '@generated/enums/player-backgrounds-mode';
import { StatType } from '@generated/enums/stat-type';
import { PlayerAppModel } from '@generated/models';
import { ScreenshotService } from '@services/desktop/screenshot.service';
import { SettingsService } from '@services/settings.service';
import { InputObservable } from '@stewie/framework';
import { combineLatest, Observable } from 'rxjs';
import { map, shareReplay, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-player',
  templateUrl: './player.component.html'
})
export class PlayerComponent {

  @Input()
  @InputObservable()
  player: PlayerAppModel;
  player$!: Observable<PlayerAppModel>;

  @Input()
  cw: boolean;

  @Input()
  last: boolean;

  @Input()
  first: boolean;

  @Input()
  index: number;

  @Output()
  clickPlayer = new EventEmitter();

  private colorObs$ = combineLatest([
    this.settings.form.monitorConfig.playerBackgrounds.valueChanges.pipe(startWith(this.settings.form.monitorConfig.playerBackgrounds.value)),
    this.settings.form.monitorConfig.playerBackgroundsMode.valueChanges.pipe(startWith(this.settings.form.monitorConfig.playerBackgroundsMode.value)),
    this.settings.form.monitorConfig.soloStats.valueChanges.pipe(startWith(this.settings.form.monitorConfig.soloStats.value)),
    this.player$
  ]).pipe(map(arr => {
    const playerBackgrounds = arr[0];
    const playerBackgroundsMode = arr[1];
    const soloStats = arr[2];
    const player = arr[3];

    const color = this.getColor(playerBackgroundsMode, playerBackgrounds, player, soloStats);

    return {
      background: playerBackgroundsMode === PlayerBackgroundsMode.Background
        ? this.sanitizer.sanitize(SecurityContext.STYLE, color + '28')
        : '',
      border: playerBackgroundsMode === PlayerBackgroundsMode.Border
        ? this.sanitizer.sanitize(SecurityContext.STYLE, color + '99')
        : '#FFF',
      borderEnabled: playerBackgroundsMode === PlayerBackgroundsMode.Border
    };
  }), shareReplay(1));

  backgroundColor$ = this.colorObs$.pipe(map(d => d.background));
  borderColor$ = this.colorObs$.pipe(map(d => d.border));
  borderEnabled$ = this.colorObs$.pipe(map(d => d.borderEnabled));

  config$ = this.settings.form.monitorConfig.value$;

  constructor(public el: ElementRef,
              private sanitizer: DomSanitizer,
              public settings: SettingsService,
              @Optional() public screenshotService: ScreenshotService) {

  }


  private getColor(playerBackgroundsMode: PlayerBackgroundsMode, playerBackgrounds: PlayerBackgrounds, player: PlayerAppModel, soloStats: StatType[]) {

    if (playerBackgroundsMode !== PlayerBackgroundsMode.Disabled) {

      const prStats = soloStats.includes(StatType.Pr) ? player.soloShipStats : player.shipStats;
      if (playerBackgrounds === PlayerBackgrounds.Pr && prStats) {
        return prStats?.personalRatingColor;
      }

      const wrStats = soloStats.includes(StatType.Wr) ? player.soloShipStats : player.shipStats;
      if (playerBackgrounds === PlayerBackgrounds.Wr && wrStats?.battles > 0) {
        return wrStats?.winrateColor;
      }

      const accWrStats = soloStats.includes(StatType.AccWr) ? player.soloOverallStats : player.overallStats;
      if (playerBackgrounds === PlayerBackgrounds.AccWr || (playerBackgrounds === PlayerBackgrounds.Wr && wrStats?.battles <= 0)) {
        return accWrStats?.winrateColor;
      }
      const dmgStats = soloStats.includes(StatType.AvgDamage) ? player.soloShipStats : player.shipStats;
      if (playerBackgrounds === PlayerBackgrounds.AvgDmg && dmgStats) {
        return dmgStats?.averageDamageColor;
      }
    }
    return '';
  }
}
