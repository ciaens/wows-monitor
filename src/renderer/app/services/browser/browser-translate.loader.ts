import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';
import { Observable } from 'rxjs';

/** Browser build: the express host (src/server/i18n.middleware.ts) serves the merged i18n JSON at /i18n/:lang. */
@Injectable({ providedIn: 'root' })
export class BrowserTranslateLoader implements TranslocoLoader {
  private readonly http = inject(HttpClient);

  getTranslation(lang: string): Observable<Translation> {
    return this.http.get<Translation>(`/i18n/${lang}`);
  }
}
