import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadingBarModule } from '@ngx-loading-bar/core';
import { TranslateModule } from '@ngx-translate/core';
import { GatewayTokenService } from '@services/gateway-token.service';
import { GatewayService } from '@services/gateway.service';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { JwtAuthService } from '@services/jwt-auth.service';
import { SettingsService } from '@services/settings.service';
import { IsBrowserDirective } from '@shared/directives/is-browser.directive';
import { IsDesktopDirective } from '@shared/directives/is-desktop.directive';
import { IsWindowsDirective } from '@shared/directives/is-windows.directive';
import { AUTH_SERVICE } from '@stewie/framework';
import { DialogService } from 'primeng/dynamicdialog';
import { ToastModule } from 'primeng/toast';
import { pairwise } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { IS_DESKTOP } from '../../tokens';
import { SetPositionComponent } from './set-position/set-position.component';
import { TitlebarComponent } from './titlebar/titlebar.component';
import { TopbarComponent } from './topbar/topbar.component';

@Component({
  templateUrl: './main.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IsDesktopDirective,
    IsWindowsDirective,
    TitlebarComponent,
    TopbarComponent,
    LoadingBarModule,
    IsBrowserDirective,
    RouterOutlet,
    ToastModule,
    TranslateModule
  ],
  standalone: true
})
export class MainComponent {

  private readonly isDesktop = inject(IS_DESKTOP);
  private readonly electronApi = inject(ELECTRON_API, { optional: true });
  private readonly dialogService = inject(DialogService);
  private readonly gateway = inject(GatewayService);
  private readonly gatewayTokenService = inject(GatewayTokenService);
  private readonly authService = inject<JwtAuthService>(AUTH_SERVICE);
  private readonly settingsService = inject(SettingsService);

  constructor() {
    if (this.electronApi) {
      this.electronApi.events.setPosition.subscribe(state => {
        this.dialogService.open(SetPositionComponent, {
          width: '360px',
          styleClass: 'custom-popup ' + (this.isDesktop ? 'desktop' : 'browser'),
          data: state,
          header: 'Set Window Position'
        });
      });
    }

    // Reconnect gateway when the user auth status changed
    this.authService.isAuthenticated$.pipe(pairwise()).subscribe(async ([prev, curr]) => {

      // Was logged out, now logged in. Load updated config and reset the gateway token
      if (prev != true && curr == true) {
        const { useConfig } = await this.settingsService.loadConfig();
        this.settingsService.form.setValue(useConfig, { emitEvent: false });
        this.settingsService.form.uuid.setValue(this.authService.userInfo()!.uuid, { emitEvent: false });
        this.gatewayTokenService.setToken(null);
      }

      // status changed
      if (prev != null && prev != curr) {
        this.gateway.connect();
      }
    });

    this.settingsService.settingsSavedSubject.pipe(debounceTime(300)).subscribe(() => {
      if (this.authService.isAuthenticated() && this.authService.userInfo()?.syncSettings) {
        this.gateway.sendConfigSave(this.settingsService.form.value);
      }
    });

    this.gateway.connect();
  }

  // constructor(
  //   private translateService: TranslateService,
  //   private changelogsService: ChangelogApiService,
  //   private settingsService: SettingsService,
  //   private dialogService: DialogService,
  //   @Inject(ElectronServiceToken) private electronService: ElectronService) {
  //
  // }

  // async ngAfterViewInit() {
  //   // await this.settingsService.waitForInitialized();
  //   if (!this.settingsService.form.analyticsInfoSeen.value) {
  //     this.showAnalyticsInfo();
  //   } else {
  //     this.showChangelogs();
  //   }
  // }
  //
  // showAnalyticsInfo() {
  //   const ref = this.dialogService.open(AnalyticsInfoComponent, {
  //     styleClass: 'custom-popup ' + (environment.browser ? 'browser' : 'desktop'),
  //     closable: false,
  //     header: this.translateService.instant('analytics.dialogHeader')
  //   });
  //   ref.onClose.pipe(first()).subscribe(() => {
  //     this.showChangelogs();
  //   });
  // }
  //
  // showChangelogs() {
  //   this.changelogsService.latest(this.settingsService.form.monitorConfig.allowBeta.value ? { channel: 'beta' } : null)
  //     .pipe(filterNotNull())
  //     .subscribe(changelog => {
  //       if (!this.settingsService.form.seenChangelogs.value || !this.settingsService.form.seenChangelogs.value.some(id => id == changelog.id)) {
  //         const ref = this.dialogService.open(ChangelogComponent, {
  //           styleClass: 'custom-popup ' + (environment.browser ? 'browser' : 'desktop'),
  //           header: this.translateService.instant('changelogs.dialogHeader', { version: changelog.version }),
  //           data: {
  //             changelog
  //           }
  //         });
  //         ref.onClose.subscribe(() => {
  //           this.settingsService.form.seenChangelogs.value.push(changelog.id);
  //           this.settingsService.form.seenChangelogs.updateValueAndValidity({ emitEvent: true });
  //         });
  //       }
  //     });
  // }
}
