import { inject } from '@angular/core';
import { UpdateService } from '@interfaces/update.service';
import { SettingsService } from '@services/settings.service';
import { BehaviorSubject } from 'rxjs';
import { IS_WINDOWS } from '../../tokens';
import { ELECTRON_API } from '../interfaces/electron-api.interface';

export class ElectronUpdateService implements UpdateService {

  private readonly electronApi = inject(ELECTRON_API);
  private readonly settingsService = inject(SettingsService);
  private readonly isWindows = inject(IS_WINDOWS);

  private readonly updateAvailableSubject = new BehaviorSubject<boolean | null>(null);
  private readonly updateProgressSubject = new BehaviorSubject<number>(0);

  readonly updateAvailable$ = this.updateAvailableSubject.asObservable();
  readonly updateProgress$ = this.updateProgressSubject.asObservable();

  constructor() {
    this.electronApi.events.checkingForUpdate.subscribe();
    this.electronApi.events.updateAvailable.subscribe(() => {
      this.updateAvailableSubject.next(true);
    });

    this.electronApi.events.updateNotAvailable.subscribe(() => {
      this.updateAvailableSubject.next(false);
    });

    this.electronApi.events.updateError.subscribe(() => {
      this.updateAvailableSubject.next(false);
    });

    this.electronApi.events.downloadProgress.subscribe(info => {
      this.updateProgressSubject.next(info.percent);
    });

    this.electronApi.events.updateDownloaded.subscribe(info => {
      this.updateAvailableSubject.next(true);
    });
  }


  async checkForUpdate() {
    await this.settingsService.waitForInitialized();
    if (this.settingsService.form.monitorConfig.autoUpdate.value && this.isWindows) {
      this.electronApi.actions.checkForUpdate();
    } else {
      this.updateAvailableSubject.next(false);
    }
  }

  quitAndInstall() {
    this.electronApi.actions.quitAndInstall();
  }
}
