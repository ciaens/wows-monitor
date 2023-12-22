import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { SettingsService } from '@services/settings.service';
import { AppInitService, AUTH_SERVICE } from '@stewie/framework';
import { PrimeNGConfig } from 'primeng/api';
import { forkJoin, from } from 'rxjs';
import { first, map, switchMap, take } from 'rxjs/operators';

export function appCanActivate(): ReturnType<CanActivateFn> {
  const primeNgConfig = inject(PrimeNGConfig);
  const translate = inject(TranslateService);
  const appInitService = inject(AppInitService);
  const settingsService = inject(SettingsService);
  const authService = inject(AUTH_SERVICE);

  const primengName = 'primeng';
  translate.get(primengName).pipe(take(1)).subscribe(res => primeNgConfig.setTranslation(res));

  const lang = translate.langs.includes(translate.getBrowserLang()!)
    ? translate.getBrowserLang()! : translate.defaultLang;

  return forkJoin([
    translate.use(lang),
    authService.isLoaded$.pipe(first(v => v))
  ])
    .pipe(
      switchMap(() => from(settingsService.initialize())),
      switchMap(() => appInitService.isInitialized$.pipe(first(x => x))),
      map(() => true));
}
