import { inject, Inject } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';
import { environment } from '@environments/environment';
import { LoggerService, LoggerServiceToken } from '@interfaces/logger.service';
import { UpdateService } from '@interfaces/update.service';
import { MESSAGING } from '@stewie/framework';
import { BehaviorSubject } from 'rxjs';
import { filter } from 'rxjs/operators';
import { messagingKeys } from '../../messaging-keys';

export class ServiceWorkerUpdateService implements UpdateService {

  private _$updateAvailable = new BehaviorSubject<boolean | null>(null);
  private _$updateProgress = new BehaviorSubject<number>(0);

  updateChecked = false;

  get $updateAvailable() {
    return this._$updateAvailable.asObservable();
  }

  get $updateProgress() {
    return this._$updateProgress.asObservable();
  }

  private messaging = inject(MESSAGING);

  constructor(
    private swUpdate: SwUpdate,
    @Inject(LoggerServiceToken) private logger: LoggerService) {

    this.swUpdate.versionUpdates.pipe(filter(e => e.type === 'VERSION_READY')).subscribe(event => {
      if (environment.browser) {
        this.messaging.warn(messagingKeys.restartForUpdate);
        setTimeout(() => this.quitAndInstall(), 3000);
      } else {
        this._$updateAvailable.next(true);
      }
    });
  }

  checkForUpdate() {
    this.swUpdate.checkForUpdate();
  }

  quitAndInstall() {
    this.logger.debug('[Updater]', '(quitAndInstall)');
    this.swUpdate.activateUpdate().then(() => {
      this.logger.debug('[Updater]', '(activateUpdate)');
      window.location.reload();
    });
  }

}
