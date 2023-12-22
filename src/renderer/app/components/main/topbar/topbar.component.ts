import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { faBars, faCamera, faChevronLeft, faCompress, faExpand } from '@fortawesome/free-solid-svg-icons';
import { FetchingStatus } from '@generated/enums/fetching-status';
import { MatchGroup } from '@generated/enums/match-group';
import { ScreenshotService } from '@services/electron/screenshot.service';
import { GatewayService } from '@services/gateway.service';
import { SettingsService } from '@services/settings.service';
import { TopbarTitleService } from '@services/topbar-title.service';
import { filterNotNull } from '@stewie/framework';
import { combineLatest } from 'rxjs';

export function isMatchGroup(infoGroup: MatchGroup, check: MatchGroup) {
  const str = infoGroup as any as string;
  return str === MatchGroup[check];
}

@Component({
  selector: 'app-topbar',
  templateUrl: './topbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TopbarComponent {

  protected readonly MatchGroup = MatchGroup;
  protected readonly menuIcon = faBars;
  protected readonly expandIcon = faExpand;
  protected readonly compressIcon = faCompress;
  protected readonly cameraIcon = faCamera;
  protected readonly backIcon = faChevronLeft;

  protected sidebarVisible = false;
  protected isFullscreen = false;

  private readonly gateway = inject(GatewayService);
  // private apiService = inject(ApiService);
  private readonly document = inject(DOCUMENT);

  protected readonly settingsService = inject(SettingsService);
  protected readonly topbarTitleService = inject(TopbarTitleService);
  protected readonly screenshotService = inject(ScreenshotService, { optional: true });

  constructor() {
    this.document.documentElement.onfullscreenchange = () => {
      this.isFullscreen = this.document.fullscreenElement != null;
    };

    combineLatest([
      this.gateway.fetchingStatus$,
      this.gateway.match$.pipe(filterNotNull())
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
    if (this.isFullscreen) {
      try {
        await this.document.exitFullscreen();
      } catch {
      }
    } else {
      await this.document.documentElement.requestFullscreen();
      this.isFullscreen = true;
      try {
        if (screen.orientation['lock']) {
          await screen.orientation['lock']('landscape');
        }
      } catch {
      }
    }
  }

  toggleSidebar = () => {
    this.sidebarVisible = !this.sidebarVisible;
  };
}
