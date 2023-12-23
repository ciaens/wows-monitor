import { DOCUMENT } from '@angular/common';
import { AfterViewInit, ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faDesktop } from '@fortawesome/free-solid-svg-icons';
import { TranslateModule } from '@ngx-translate/core';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { SettingsService } from '@services/settings.service';
import { FilePickerComponent } from '@shared/components/file-picker/file-picker.component';
import { ExternalLinkDirective } from '@shared/directives/external-link.directive';
import { IsBrowserDirective } from '@shared/directives/is-browser.directive';
import { IsDesktopDirective } from '@shared/directives/is-desktop.directive';
import { IsWindowsDirective } from '@shared/directives/is-windows.directive';
import { SanitizeHtmlPipe } from '@stewie/framework';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';
import { InputSwitchModule } from 'primeng/inputswitch';
import { MultiSelectModule } from 'primeng/multiselect';
import { SelectButtonModule } from 'primeng/selectbutton';
import { IS_DESKTOP } from '../../../tokens';
import {
  fontSizeOptions,
  layoutModeOptions,
  playerBackgroundsModeOptions,
  playerBackgroundsOptions,
  soloStatsOptions,
  teamWinrateOptions
} from './settings-select-items';


@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  standalone: true,
  imports: [
    FaIconComponent,
    RouterLink,
    TranslateModule,
    CardModule,
    IsWindowsDirective,
    IsDesktopDirective,
    InputSwitchModule,
    ReactiveFormsModule,
    IsBrowserDirective,
    SelectButtonModule,
    MultiSelectModule,
    SanitizeHtmlPipe,
    DialogModule,
    ExternalLinkDirective,
    ButtonModule,
    FilePickerComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SettingsComponent implements AfterViewInit {

  private readonly document = inject(DOCUMENT);
  protected readonly settingsService = inject(SettingsService);
  private readonly electronApi = inject(ELECTRON_API, { optional: true });
  private readonly isDesktop = inject(IS_DESKTOP);
  protected readonly faDesktop = faDesktop;

  protected readonly layoutModeOptions = layoutModeOptions;
  protected readonly playerBackgroundsModeOptions = playerBackgroundsModeOptions;
  protected readonly playerBackgroundsOptions = playerBackgroundsOptions;
  protected readonly soloStatsOptions = soloStatsOptions;
  protected readonly teamWinrateOptions = teamWinrateOptions;
  protected readonly fontSizeOptions = fontSizeOptions;

  readonly showExaplanationDialog = signal(false);

  protected readonly monitorConfig = this.settingsService.form!.monitorConfig;

  ngAfterViewInit() {
    if (this.document.location.hash) {
      this.scrollToSection(this.document.location.hash);
    }
  }

  private scrollToSection(section: string) {
    this.document.getElementsByName(section)?.item(0)?.scrollIntoView({ behavior: 'smooth' });
  }

  openLogs() {
    this.electronApi?.actions.openLogsFolder();
  }
}
