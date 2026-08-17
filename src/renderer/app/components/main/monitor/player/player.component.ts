import { NgClass, NgStyle } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, EventEmitter, inject, Input, Output, SecurityContext } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { DomSanitizer } from '@angular/platform-browser';
import { LayoutMode } from '@generated/enums/layout-mode';
import { PlayerBackgrounds } from '@generated/enums/player-backgrounds';
import { PlayerBackgroundsMode } from '@generated/enums/player-backgrounds-mode';
import { StatType } from '@generated/enums/stat-type';
import { PlayerAppModel } from '@generated/models';
import { TranslocoPipe } from '@jsverse/transloco';
import { ScreenshotService } from '@services/electron/screenshot.service';
import { SettingsService } from '@services/settings.service';
import { RomanPipe } from '@shared/pipes/roman.pipe';
import { filterNotNull, SanitizeCssPipe } from '@stewie/framework/common';
import { InputObservable } from '@shared/framework-compat';
import { combineLatest, Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { StatAccBattlesComponent } from './stat-acc-battles/stat-acc-battles.component';
import { StatAccWrComponent } from './stat-acc-wr/stat-acc-wr.component';
import { StatKarmaComponent } from './stat-karma/stat-karma.component';
import { StatShipBattlesComponent } from './stat-ship-battles/stat-ship-battles.component';
import { StatShipDamageComponent } from './stat-ship-damage/stat-ship-damage.component';
import { StatShipFragsComponent } from './stat-ship-frags/stat-ship-frags.component';
import { StatShipPrComponent } from './stat-ship-pr/stat-ship-pr.component';
import { StatShipWinsComponent } from './stat-ship-wins/stat-ship-wins.component';
import { StatShipWrComponent } from './stat-ship-wr/stat-ship-wr.component';
import { StatShipXpComponent } from './stat-ship-xp/stat-ship-xp.component';

@Component({
  selector: 'app-player',
  templateUrl: './player.component.html',
  standalone: true,
  imports: [
    NgClass,
    NgStyle,
    TranslocoPipe,
    SanitizeCssPipe,
    RomanPipe,
    StatAccWrComponent,
    StatAccBattlesComponent,
    StatKarmaComponent,
    StatShipWrComponent,
    StatShipBattlesComponent,
    StatShipWinsComponent,
    StatShipPrComponent,
    StatShipDamageComponent,
    StatShipFragsComponent,
    StatShipXpComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PlayerComponent {

  private readonly settingsService = inject(SettingsService);
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly screenshotService = inject(ScreenshotService, { optional: true });

  @Input({ required: true })
  @InputObservable()
  player!: PlayerAppModel;
  player$!: Observable<PlayerAppModel>;

  @Input()
  cw: boolean = false;

  @Input()
  last: boolean = false;

  @Input()
  first: boolean = false;

  @Input({ required: true })
  index!: number;

  @Output()
  clickPlayer = new EventEmitter();

  private readonly config = this.settingsService.monitorConfig;
  private readonly playerBackgrounds = computed(() => this.config()?.playerBackgrounds);
  private readonly playerBackgroundsMode = computed(() => this.config()?.playerBackgroundsMode);
  private readonly soloStats = computed(() => this.config()?.soloStats);

  private readonly colorObs$ = combineLatest([
    toObservable(this.playerBackgrounds).pipe(filterNotNull()),
    toObservable(this.playerBackgroundsMode).pipe(filterNotNull()),
    toObservable(this.soloStats).pipe(filterNotNull()),
    this.player$.pipe(filterNotNull())
  ]).pipe(map(([playerBackgrounds, playerBackgroundsMode, soloStats, player]) => {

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



  protected readonly backgroundColor = toSignal(this.colorObs$.pipe(map(d => d.background)));
  protected readonly borderColor = toSignal(this.colorObs$.pipe(map(d => d.border)));
  protected readonly borderEnabled = toSignal(this.colorObs$.pipe(map(d => d.borderEnabled)));
  protected readonly coloredValues = computed(() => this.config()?.coloredValues);
  protected readonly highContrastMode = computed(() => this.config()?.highContrastMode);
  protected readonly layoutMode = computed(() => this.config()?.layoutMode);
  protected readonly anonymScreenshot = computed(() => this.config()?.anonymScreenshot);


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

  protected readonly LayoutMode = LayoutMode;
}
