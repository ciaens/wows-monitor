import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { getBrowserLang, TranslocoService } from '@jsverse/transloco';
import { SettingsService } from '@services/settings.service';
import { AppInitService, AUTH_SERVICE } from '@stewie/framework/common';
import { PrimeNG } from 'primeng/config';
import { forkJoin, from } from 'rxjs';
import { first, map, switchMap, take, tap } from 'rxjs/operators';

export function appCanActivate(): ReturnType<CanActivateFn> {
  const primeNgConfig = inject(PrimeNG);
  const translate = inject(TranslocoService);
  const appInitService = inject(AppInitService);
  const settingsService = inject(SettingsService);
  const authService = inject(AUTH_SERVICE);

  const availableLangs = translate.getAvailableLangs().map(l => typeof l === 'string' ? l : l.id);
  const browserLang = getBrowserLang();
  const lang = browserLang && availableLangs.includes(browserLang) ? browserLang : translate.getDefaultLang();

  return forkJoin([
    translate.load(lang).pipe(
      take(1),
      tap(() => {
        translate.setActiveLang(lang);
        primeNgConfig.setTranslation(translate.translateObject('primeng'));
      })),
    authService.isLoaded$.pipe(first(v => v))
  ])
    .pipe(
      switchMap(() => from(settingsService.initialize())),
      switchMap(() => appInitService.isInitialized$.pipe(first(x => x))),
      map(() => true));
}
