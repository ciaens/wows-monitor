import { inject, Injectable } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';
import { from, Observable } from 'rxjs';
import { ELECTRON_API } from '../interfaces/electron-api.interface';

/** Loads the merged i18n JSON (app en.json + framework en-default.json) from the Electron main process over IPC. */
@Injectable({ providedIn: 'root' })
export class ElectronTranslateLoader implements TranslocoLoader {

  private readonly electronApi = inject(ELECTRON_API);

  getTranslation(lang: string): Observable<Translation> {
    return from(this.electronApi.invoke('getTranslation', lang) as Promise<Translation>);
  }
}
