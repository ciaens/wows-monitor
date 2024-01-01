import { InjectionToken, Provider, Type } from '@angular/core';
import { Observable } from 'rxjs';

export const UPDATE_SERVICE = new InjectionToken<UpdateService>('UPDATE_SERVICE');

export function provideUpdateService(service: Type<UpdateService>): Provider {
  return { provide: UPDATE_SERVICE, useClass: service };
}

export interface UpdateService {

  updateAvailable$: Observable<boolean | null>;
  updateProgress$: Observable<number>;

  checkForUpdate(): void;

  quitAndInstall(): void;
}
