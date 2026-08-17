import { inject } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';
import { UpdateService } from '@interfaces/update.service';
import { MESSAGING } from '@stewie/framework/common';
import { BehaviorSubject } from 'rxjs';
import { filter } from 'rxjs/operators';
import { messagingKeys } from '../../messaging-keys';
import { IS_DESKTOP } from '../../tokens';

export class ServiceWorkerUpdateService implements UpdateService {

  private messaging = inject(MESSAGING);
  private swUpdate = inject(SwUpdate);
  private isDesktop = inject(IS_DESKTOP);

  private readonly updateAvailableSubject = new BehaviorSubject<boolean | null>(null);
  private readonly updateProgressSubject = new BehaviorSubject<number>(0);

  readonly updateAvailable$ = this.updateAvailableSubject.asObservable();
  readonly updateProgress$ = this.updateProgressSubject.asObservable();


  constructor() {
    this.swUpdate.versionUpdates.pipe(filter(e => e.type === 'VERSION_READY')).subscribe(() => {
      if (!this.isDesktop) {
        this.messaging.warn(messagingKeys.restartForUpdate);
        setTimeout(() => this.quitAndInstall(), 3000);
      } else {
        this.updateAvailableSubject.next(true);
      }
    });
  }

  checkForUpdate() {
    this.swUpdate.checkForUpdate().then();
  }

  quitAndInstall() {
    this.swUpdate.activateUpdate().then(() => {
      window.location.reload();
    });
  }

}
