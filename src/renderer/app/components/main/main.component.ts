import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, inject, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChangelogApiService } from '@generated/services/changelog-api.service';
import { LoadingBarModule } from '@ngx-loading-bar/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { ChangelogService } from '@services/changelog.service';
import { GatewayTokenService } from '@services/gateway-token.service';
import { GatewayService } from '@services/gateway.service';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { JwtAuthService } from '@services/jwt-auth.service';
import { SettingsService } from '@services/settings.service';
import { IsBrowserDirective } from '@shared/directives/is-browser.directive';
import { IsDesktopDirective } from '@shared/directives/is-desktop.directive';
import { IsWindowsDirective } from '@shared/directives/is-windows.directive';
import { AUTH_SERVICE, filterNotNull } from '@stewie/framework/common';
import { ScrollService } from '@shared/framework-compat';
import { DialogService } from 'primeng/dynamicdialog';
import { ToastModule } from 'primeng/toast';
import { pairwise } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { IS_DESKTOP } from '../../tokens';
import { ChangelogComponent } from './changelogs/changelog/changelog.component';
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
    TranslocoPipe
  ],
  standalone: true
})
export class MainComponent implements AfterViewInit {

  private readonly isDesktop = inject(IS_DESKTOP);
  private readonly electronApi = inject(ELECTRON_API, { optional: true });
  private readonly dialogService = inject(DialogService);
  private readonly gateway = inject(GatewayService);
  private readonly gatewayTokenService = inject(GatewayTokenService);
  private readonly authService = inject<JwtAuthService>(AUTH_SERVICE);
  private readonly settingsService = inject(SettingsService);
  private readonly changelogService = inject(ChangelogService);
  private readonly translate = inject(TranslocoService);
  private readonly scrollService = inject(ScrollService);

  @ViewChild('main')
  main?: ElementRef<HTMLElement>;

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

    this.settingsService.settingsSaved$.pipe(debounceTime(300)).subscribe(() => {
      if (this.authService.isAuthenticated() && this.authService.userInfo()?.syncSettings) {
        this.gateway.sendConfigSave(this.settingsService.form.getRawValue());
      }
    });

    this.gateway.connect();
  }

  async ngAfterViewInit() {
    this.showChangelogs();
    if (this.main)
      this.scrollService.listen(this.main.nativeElement);
  }

  showChangelogs() {
    this.changelogService.latestChangelog$
      .pipe(filterNotNull())
      .subscribe(changelog => {
        if (!this.settingsService.form.seenChangelogs.value || !this.settingsService.form.seenChangelogs.value.some(id => id == changelog.id)) {
          const ref = this.dialogService.open(ChangelogComponent, {
            styleClass: 'custom-popup ' + (this.isDesktop ? 'desktop' : 'browser'),
            header: this.translate.translate('changelogs.dialogHeader', { version: changelog.version }),
            data: changelog
          });
          ref?.onClose.subscribe(() => {
            this.settingsService.form.seenChangelogs.value.push(changelog.id);
            this.settingsService.form.seenChangelogs.updateValueAndValidity({ emitEvent: true });
          });
        }
      });
  }
}
