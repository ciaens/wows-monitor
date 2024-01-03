import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { APP_VERSION } from '../../common-providers';
import { IS_DESKTOP, IS_WINDOWS } from '../tokens';

export const appVersionInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const version = inject(APP_VERSION);
  const isWindows = inject(IS_WINDOWS, { optional: true });
  const isDesktop = inject(IS_DESKTOP);

  const headers = {
    'x-app-version': version,
    'x-app-source': isDesktop ? 'desktop' : 'browser'
  };

  if (isDesktop)
    headers['x-app-platform'] = isWindows ? 'windows' : 'linux';

  return next(req.clone({
    setHeaders: headers
  }));
};
