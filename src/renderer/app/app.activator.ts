import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { PrimeNGConfig } from 'primeng/api';
import { of } from 'rxjs';
import { take } from 'rxjs/operators';

export const appCanActivate: CanActivateFn = () => {
  const primeNgConfig = inject(PrimeNGConfig);
  const translate = inject(TranslateService);
  // const appInitService = inject(AppInitService);
  // const authService = inject(AUTH_SERVICE);
  //
  const primengName = 'primeng';
  translate.get(primengName).pipe(take(1)).subscribe(res => primeNgConfig.setTranslation(res));
  //
  // const lang = translate.langs.includes(translate.getBrowserLang()!)
  //   ? translate.getBrowserLang()! : translate.defaultLang;
  //
  // return forkJoin([
  //   translate.use(lang),
  //   authService.isLoaded$.pipe(first(v => v))
  // ])
  //   .pipe(
  //     //switchMap(() => from(settingsService.initialize())),
  //     switchMap(() => appInitService.isInitialized$.pipe(first(x => x))),
  //     // switchMap(() => from(signalrService.init())),
  //     map(v => true));

  return of(true);
}
