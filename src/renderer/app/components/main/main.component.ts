import { Component, inject } from '@angular/core';
import { injectLogger } from '@services/interfaces/logger';
import { IS_DESKTOP } from '../../tokens';

@Component({
  templateUrl: './main.component.html'
})
export class MainComponent {

  isDesktop = inject(IS_DESKTOP);


  constructor() {
    const logger = injectLogger('test');
    logger.error({ myProp: 'asd' }, 'Test');
  }

  // constructor(
  //   private translateService: TranslateService,
  //   private changelogsService: ChangelogApiService,
  //   private settingsService: SettingsService,
  //   private dialogService: DialogService,
  //   @Inject(ElectronServiceToken) private electronService: ElectronService) {
  //
  //   if (!environment.browser)
  //     this.electronService.ipcRenderer.on('setPosition', (ev, obj) => {
  //       this.dialogService.open(SetPositionComponent, {
  //         styleClass: 'custom-popup ' + (environment.browser ? 'browser' : 'desktop'),
  //         data: obj,
  //         header: 'Set Window Position'
  //       });
  //     });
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
