import { AsyncPipe, DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faBars, faCamera, faChevronLeft, faCompress, faExpand } from '@fortawesome/free-solid-svg-icons';
import { FetchingStatus } from '@generated/enums/fetching-status';
import { MatchGroup } from '@generated/enums/match-group';
import { MatchGroupPipe } from '@generated/pipes/match-group-pipe';
import { TranslateModule } from '@ngx-translate/core';
import { ScreenshotService } from '@services/electron/screenshot.service';
import { GatewayService } from '@services/gateway.service';
import { SettingsService } from '@services/settings.service';
import { TopbarTitleService } from '@services/topbar-title.service';
import { IsBrowserDirective } from '@shared/directives/is-browser.directive';
import { IsDesktopDirective } from '@shared/directives/is-desktop.directive';
import { filterNotNull, ShowOnDirective, StDatePipe } from '@stewie/framework';
import { InputSwitchModule } from 'primeng/inputswitch';
import { SidebarModule } from 'primeng/sidebar';
import { TooltipModule } from 'primeng/tooltip';
import { combineLatest } from 'rxjs';
import { ConnectionComponent } from './connection/connection.component';
import { MenuComponent } from './menu/menu.component';
import { PathPickerComponent } from './path-picker/path-picker.component';
import { QuickSwitchComponent } from './quick-switch/quick-switch.component';
import { StatusComponent } from './status/status.component';

export function isMatchGroup(infoGroup: MatchGroup, check: MatchGroup) {
  const str = infoGroup as any as string;
  return str === MatchGroup[check];
}

@Component({
  selector: 'app-topbar',
  templateUrl: './topbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SidebarModule,
    MenuComponent,
    FaIconComponent,
    AsyncPipe,
    RouterLink,
    TooltipModule,
    TranslateModule,
    ShowOnDirective,
    MatchGroupPipe,
    StDatePipe,
    QuickSwitchComponent,
    InputSwitchModule,
    IsDesktopDirective,
    ReactiveFormsModule,
    StatusComponent,
    ConnectionComponent,
    IsBrowserDirective,
    PathPickerComponent
  ],
  standalone: true
})
export class TopbarComponent {

  protected readonly MatchGroup = MatchGroup;
  protected readonly menuIcon = faBars;
  protected readonly expandIcon = faExpand;
  protected readonly compressIcon = faCompress;
  protected readonly cameraIcon = faCamera;
  protected readonly backIcon = faChevronLeft;

  protected sidebarVisible = signal(false);
  protected isFullscreen = signal(false);

  private readonly gateway = inject(GatewayService);
  // private apiService = inject(ApiService);
  private readonly document = inject(DOCUMENT);
  protected readonly settingsService = inject(SettingsService);
  protected readonly topbarTitleService = inject(TopbarTitleService);
  protected readonly screenshotService = inject(ScreenshotService, { optional: true });

  constructor() {
    this.document.documentElement.onfullscreenchange = () => {
      this.isFullscreen.set(this.document.fullscreenElement != null);
    };

    combineLatest([
      this.gateway.fetchingStatus$,
      this.gateway.match$
    ]).pipe(takeUntilDestroyed())
      .subscribe(([status, info]) => {
        if (status === FetchingStatus.Fetching || !info) {
          this.settingsService.form.forcePVP.disable({ emitEvent: false });
        } else if (info && !isMatchGroup(info.matchGroup, MatchGroup.Pvp) && !isMatchGroup(info.matchGroup, MatchGroup.Clan)
          && !isMatchGroup(info.matchGroup, MatchGroup.Brawl)) {
          this.settingsService.form.forcePVP.enable({ emitEvent: false });
        }

        //TODO: maybe enable again?
        // this.cd.detectChanges();
      });

    // TODO: Readd this
    // this.settingsService.form.forcePVP.valueChanges.pipe(takeUntilDestroyed())
    //   .subscribe(() => this.apiService.resendState());
  }

  async fullscreenSwitch() {
    if (this.isFullscreen()) {
      try {
        await this.document.exitFullscreen();
      } catch {
      }
    } else {
      await this.document.documentElement.requestFullscreen();
      this.isFullscreen.set(true);
      try {
        if (screen.orientation['lock']) {
          await screen.orientation['lock']('landscape');
        }
      } catch {
      }
    }
  }

  toggleSidebar = () => {
    this.sidebarVisible.set(!this.sidebarVisible());
  };
}
