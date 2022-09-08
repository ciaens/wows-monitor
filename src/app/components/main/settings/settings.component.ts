import { AfterViewInit, Component, Inject, OnInit, Optional } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { faDesktop } from '@fortawesome/free-solid-svg-icons';
import { FontSize, LayoutMode, PlayerBackgrounds, PlayerBackgroundsMode, StatType, TeamWinrate } from '@generated/models';
import { ElectronService, ElectronServiceToken } from '@interfaces/electron.service';
import { TranslateService } from '@ngx-translate/core';
import { ScrollService } from '@services/scroll.service';
import { SettingsService } from '@services/settings.service';
import { BaseService } from '@stewie/framework';
import { Observable } from 'rxjs';

declare type ExtSelectItem = { label$: Observable<string>; value: any };

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  providers: [BaseService]
})
export class SettingsComponent implements OnInit, AfterViewInit {

  faDesktop = faDesktop;

  showExaplanationDialog = false;

  fontSizeOptions: ExtSelectItem[] = [
    {
      label$: this.translate.get('settings.appearance.fontsize.items.small'),
      value: FontSize.Small
    },
    {
      label$: this.translate.get('settings.appearance.fontsize.items.normal'),
      value: FontSize.Normal
    },
    {
      label$: this.translate.get('settings.appearance.fontsize.items.big'),
      value: FontSize.Big
    } //,
    // {
    //   label$: this.translate.get('settings.appearance.fontsize.items.huge'),
    //   value: FontSize.Huge
    // }
  ];

  layoutModeOptions: ExtSelectItem[] = [
    {
      label$: this.translate.get('settings.appearance.layoutMode.items.normal'),
      value: LayoutMode.Normal
    },
    {
      label$: this.translate.get('settings.appearance.layoutMode.items.compact'),
      value: LayoutMode.Compact
    },
    {
      label$: this.translate.get('settings.appearance.layoutMode.items.legacy'),
      value: LayoutMode.Legacy
    }
  ];

  playerBackgroundsOptions: ExtSelectItem[] = [
    {
      label$: this.translate.get('settings.appearance.playerBackgrounds.items.pr'),
      value: PlayerBackgrounds.Pr
    },
    {
      label$: this.translate.get('settings.appearance.playerBackgrounds.items.wr'),
      value: PlayerBackgrounds.Wr
    },
    {
      label$: this.translate.get('settings.appearance.playerBackgrounds.items.accwr'),
      value: PlayerBackgrounds.AccWr
    },
    {
      label$: this.translate.get('settings.appearance.playerBackgrounds.items.avgDmg'),
      value: PlayerBackgrounds.AvgDmg
    }
  ];

  playerBackgroundsModeOptions: ExtSelectItem[] = [
    {
      label$: this.translate.get('settings.appearance.playerBackgroundsMode.items.disabled'),
      value: PlayerBackgroundsMode.Disabled
    },
    {
      label$: this.translate.get('settings.appearance.playerBackgroundsMode.items.background'),
      value: PlayerBackgroundsMode.Background
    },
    {
      label$: this.translate.get('settings.appearance.playerBackgroundsMode.items.border'),
      value: PlayerBackgroundsMode.Border
    }
  ];

  teamWinrateOptions: ExtSelectItem[] = [
    {
      label$: this.translate.get('settings.appearance.teamWinrate.items.average'),
      value: TeamWinrate.Average
    },
    {
      label$: this.translate.get('settings.appearance.teamWinrate.items.weighted'),
      value: TeamWinrate.Weighted
    },
    {
      label$: this.translate.get('settings.appearance.teamWinrate.items.median'),
      value: TeamWinrate.Median
    }
  ];

  // AccWr = 1,
  // AccBattles = 2,
  // AccWins = 3,
  // Wr = 8,
  // Battles = 9,
  // Wins = 10,
  // AvgXp = 11,
  // AvgDamage = 12,
  // AvgFrags = 13,
  // Pr = 14

  soloStatsOptions: ExtSelectItem[] = [
    {
      label$: this.translate.get('settings.appearance.soloStats.items.accWr'),
      value: StatType.AccWr
    },
    {
      label$: this.translate.get('settings.appearance.soloStats.items.accBattles'),
      value: StatType.AccBattles
    },
    // {
    //   label$: this.translate.get('settings.appearance.soloStats.items.accWins'),
    //   value: StatType.AccWins
    // },
    {
      label$: this.translate.get('settings.appearance.soloStats.items.wr'),
      value: StatType.Wr
    },
    {
      label$: this.translate.get('settings.appearance.soloStats.items.battles'),
      value: StatType.Battles
    },
    {
      label$: this.translate.get('settings.appearance.soloStats.items.wins'),
      value: StatType.Wins
    },
    {
      label$: this.translate.get('settings.appearance.soloStats.items.avgXp'),
      value: StatType.AvgXp
    },
    {
      label$: this.translate.get('settings.appearance.soloStats.items.avgDamage'),
      value: StatType.AvgDamage
    },
    {
      label$: this.translate.get('settings.appearance.soloStats.items.avgFrags'),
      value: StatType.AvgFrags
    },
    {
      label$: this.translate.get('settings.appearance.soloStats.items.pr'),
      value: StatType.Pr
    }
  ];

  public monitorConfig = this.settingsService.form.monitorConfig;

  constructor(public settingsService: SettingsService,
              private translate: TranslateService,
              @Inject(ElectronServiceToken) private electronService: ElectronService,
              private activatedRoute: ActivatedRoute,
              private scrollService: ScrollService,
              private base: BaseService,
              @Optional() @Inject('fs-separator') private fsSeparator: string,
              @Optional() @Inject('platform') public platform: string) {

  }

  ngOnInit() {
  }

  ngAfterViewInit() {
    this.activatedRoute.params
      .pipe(this.base.untilDestroy())
      .subscribe(params => {
        if (params.goto) {
          this.scrollService.scrollToAnchor(params.goto);
        }
      });
  }


  openLogs() {
    const path = [process.env.APPDATA, '@wows-monitor', 'app', 'logs', 'main.log'].join(this.fsSeparator);
    this.electronService.shell.showItemInFolder(path);
  }
}
