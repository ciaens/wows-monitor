import { ChangeDetectorRef, Component, OnInit, Optional, ViewChild } from '@angular/core';
import { faBars, faCamera, faChevronLeft, faCompress, faExpand } from '@fortawesome/free-solid-svg-icons';
import { MatchAppModel, MatchGroup } from '@generated/models';
import { Status } from '@interfaces/signalr';
import { TranslateService } from '@ngx-translate/core';
import { ApiService } from '@services/api.service';
import { ScreenshotService } from '@services/desktop/screenshot.service';
import { GatewayService } from '@services/gateway.service';
import { SettingsService } from '@services/settings.service';
import { TopbarTitleService } from '@services/topbar-title.service';
import { SelectItem } from 'primeng/api';
import { combineLatest } from 'rxjs';
import { MenuComponent } from './menu/menu.component';

export function isMatchGroup(infoGroup: MatchGroup, check: MatchGroup) {
  const str = infoGroup as any as string;
  return str === MatchGroup[check];
}

@Component({
  selector: 'app-topbar',
  templateUrl: './topbar.component.html'
})
export class TopbarComponent implements OnInit {

  @ViewChild(MenuComponent, { static: true })
  appMenu: MenuComponent;

  menuIcon = faBars;
  expandIcon = faExpand;
  compressIcon = faCompress;
  cameraIcon = faCamera;
  backIcon = faChevronLeft;
  sidebarVisible = false;

  modes: SelectItem[] = [
    {
      label: this.translateService.instant('monitor.matchGroup.PVP'),
      value: 'PVP'
    },
    {
      label: this.translateService.instant('monitor.matchGroup.RANKED'),
      value: 'RANKED'
    },
    {
      label: this.translateService.instant('monitor.matchGroup.CLAN'),
      value: 'CLAN'
    },
    {
      label: this.translateService.instant('monitor.matchGroup.COOPERATIVE'),
      value: 'COOPERATIVE'
    },
    {
      label: this.translateService.instant('monitor.matchGroup.PVE'),
      value: 'PVE'
    },
    {
      label: this.translateService.instant('monitor.matchGroup.BRAWL'),
      value: 'BRAWL'
    },
    {
      label: this.translateService.instant('monitor.matchGroup.EVENT'),
      value: 'EVENT'
    }
  ];

  constructor(
    private translateService: TranslateService,
    public signalrService: GatewayService,
    public apiService: ApiService,
    public settingsService: SettingsService,
    public topbarTitleService: TopbarTitleService,
    private cd: ChangeDetectorRef,
    @Optional() public screenshotService: ScreenshotService
  ) {

  }

  ngOnInit() {
    document.documentElement.onfullscreenchange = () => {
      this.isFullscreen = document.fullscreenElement != null;
    };

    combineLatest([
      this.signalrService.status$,
      this.signalrService.info$
    ]).subscribe(arr => {
      const status = arr[0] as Status;
      const info = arr[1] as MatchAppModel;
      if (info) {
        console.log(info.matchGroup, MatchGroup.PVP, (info.matchGroup as any as string) !== MatchGroup[MatchGroup.PVP]);
      }

      if (status === Status.Fetching || !info) {
        this.settingsService.form.forcePVP.disable({ emitEvent: false });
      } else if (info && !isMatchGroup(info.matchGroup, MatchGroup.PVP) && !isMatchGroup(info.matchGroup, MatchGroup.CLAN)
        && !isMatchGroup(info.matchGroup, MatchGroup.BRAWL)) {
        this.settingsService.form.forcePVP.enable({ emitEvent: false });
      }
      this.cd.detectChanges();
    });

    this.settingsService.form.forcePVP.valueChanges.subscribe(() => this.apiService.resendState());
  }

  isFullscreen = false;

  async fullscreenSwitch() {
    if (this.isFullscreen) {
      try {
        await document.exitFullscreen();
      } catch {
      }
    } else {
      await document.documentElement.requestFullscreen();
      this.isFullscreen = true;
      try {
        await screen.orientation.lock('landscape');
      } catch {
      }
    }
  }

  toggleSidebar = () => {
    this.sidebarVisible = !this.sidebarVisible;
  };

  async changeForcePVP() {

  }
}
