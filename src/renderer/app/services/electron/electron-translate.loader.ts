import { inject } from '@angular/core';
import { TranslateLoader } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { fromPromise } from 'rxjs/internal/observable/innerFrom';
import { tap } from 'rxjs/operators';
import { ELECTRON_API } from '../interfaces/electron-api.interface';

export class ElectronTranslateLoader implements TranslateLoader {

    private readonly electronApi = inject(ELECTRON_API);

    getTranslation(lang: string): Observable<any> {
        return fromPromise(this.electronApi.invoke('getTranslation', lang))
          .pipe(tap(l => console.log(l)));
    }

}
