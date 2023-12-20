import { inject } from '@angular/core';
import { TranslateLoader } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { fromPromise } from 'rxjs/internal/observable/innerFrom';
import { ElectronApiService } from './electron-api.service';

export class ElectronTranslateLoader implements TranslateLoader {

    private electronApi = inject(ElectronApiService);

    getTranslation(lang: string): Observable<any> {
        return fromPromise(this.electronApi.invoke('getTranslation', lang));
    }

}
