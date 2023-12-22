import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faToggleOff } from '@fortawesome/free-solid-svg-icons';
import { LayoutMode, PlayerBackgrounds, PlayerBackgroundsMode, TeamWinrate } from '@generated/enums';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SettingsService } from '@services/settings.service';
import { filterNotNull } from '@stewie/framework';
import { MenuItem } from 'primeng/api';
import { MenuModule } from 'primeng/menu';
import { switchMap } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-quick-switch',
  templateUrl: './quick-switch.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MenuModule,
    FaIconComponent,
    AsyncPipe,
    TranslateModule
  ],
  standalone: true
})
export class QuickSwitchComponent {

  protected readonly faToggleOff = faToggleOff;

  private readonly settingsService = inject(SettingsService);
  private readonly translate = inject(TranslateService);

  protected readonly items$ = this.settingsService.formSubject.pipe(
    filterNotNull(),
    switchMap(f => f.monitorConfig.valueChanges.pipe(startWith(f.monitorConfig.value))),
    map(config => {
      const items = [] as MenuItem[];
      if (config.layoutModeQuickSwitch)
        items.push({
          label: this.translate.instant('settings.appearance.layoutMode.caption'),
          command: () => this.switchLayoutMode()
        });

      if (config.playerBackgroundsModeQuickSwitch)
        items.push({
          label: this.translate.instant('settings.appearance.playerBackgroundsMode.caption'),
          command: () => this.switchPlayerBackgroundsMode()
        });

      if (config.playerBackgroundsQuickSwitch)
        items.push({
          label: this.translate.instant('settings.appearance.playerBackgrounds.caption'),
          command: () => this.switchPlayerBackgrounds()
        });

      if (config.teamWinrateQuickSwitch)
        items.push({
          label: this.translate.instant('settings.appearance.teamWinrate.caption'),
          command: () => this.switchTeamWinrate()
        });

      return items;
    }));

  private switchTeamWinrate() {
    const values = [TeamWinrate.Average, TeamWinrate.Weighted, TeamWinrate.Median];
    this.settingsService.form.monitorConfig.teamWinrate
      .setValue(this.getNextValue(values, this.settingsService.form.monitorConfig.teamWinrate.value));
  }

  private switchLayoutMode() {
    const values = [LayoutMode.Normal, LayoutMode.Compact, LayoutMode.Legacy];
    this.settingsService.form.monitorConfig.layoutMode
      .setValue(this.getNextValue(values, this.settingsService.form.monitorConfig.layoutMode.value));
  }

  private switchPlayerBackgroundsMode() {
    const values = [PlayerBackgroundsMode.Disabled, PlayerBackgroundsMode.Background, PlayerBackgroundsMode.Border];
    this.settingsService.form.monitorConfig.playerBackgroundsMode
      .setValue(this.getNextValue(values, this.settingsService.form.monitorConfig.playerBackgroundsMode.value));
  }

  private switchPlayerBackgrounds() {
    const values = [PlayerBackgrounds.Pr, PlayerBackgrounds.Wr, PlayerBackgrounds.AccWr, PlayerBackgrounds.AvgDmg];
    this.settingsService.form.monitorConfig.playerBackgrounds
      .setValue(this.getNextValue(values, this.settingsService.form.monitorConfig.playerBackgrounds.value));
  }

  private getNextValue<T>(values: T[], currentValue: T) {
    let index = values.indexOf(currentValue);
    if (index == values.length - 1)
      index = 0;
    else
      index++;
    return values[index];
  }
}
