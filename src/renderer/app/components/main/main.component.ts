import { Component, inject } from '@angular/core';
import { ELECTRON_API } from '@services/interfaces/electron-api.interface';
import { DialogService } from 'primeng/dynamicdialog';
import { IS_DESKTOP } from '../../tokens';
import { SetPositionComponent } from './set-position/set-position.component';

@Component({
  templateUrl: './main.component.html'
})
export class MainComponent {

  private isDesktop = inject(IS_DESKTOP);
  private electronApi = inject(ELECTRON_API, { optional: true });
  private dialogService = inject(DialogService);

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
