import { HTTP_INTERCEPTORS, HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { inject, Injectable, INJECTOR, Provider } from '@angular/core';
import { JwtAuthService } from '@services/jwt-auth.service';
import { AUTH_SERVICE } from '@stewie/framework/common';

import { BehaviorSubject, from, Observable, throwError } from 'rxjs';
import { catchError, filter, switchMap, take } from 'rxjs/operators';

export function provideJwtInterceptor(): Provider {
  return { provide: HTTP_INTERCEPTORS, multi: true, useClass: JwtInterceptor };
}

@Injectable()
export class JwtInterceptor implements HttpInterceptor {

  private readonly injector = inject(INJECTOR);

  private readonly accessTokenSubject: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);
  private refreshingInProgress?: boolean;

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (req.url.includes('/identity/refresh-token')) {
      return next.handle(req);
    }

    const accessToken = sessionStorage.getItem('token');

    return next.handle(this.addAuthorizationHeader(req, accessToken!)).pipe(
      catchError(err => {
        // in case of 401 http error
        if (err instanceof HttpErrorResponse && err.status === 401) {
          // get refresh tokens
          const refreshToken = localStorage.getItem('refreshToken');

          // if there are tokens then send refresh token request
          if (refreshToken && accessToken) {
            return this.refreshToken(refreshToken, req, next);
          }

          // otherwise logout and redirect to login page
          return this.logout(err);
        }

        // in case of 403 http error (refresh token failed)
        if (err instanceof HttpErrorResponse && err.status === 403) {
          // logout and redirect to login page
          return this.logout(err);
        }
        // if error has status neither 401 nor 403 then just return this error
        return throwError(err);
      })
    );
  }

  private addAuthorizationHeader(request: HttpRequest<any>, token: string): HttpRequest<any> {
    if (token) {
      return request.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
    }
    return request;
  }

  private logout(err: any): Observable<HttpEvent<any>> {
    this.injector.get(AUTH_SERVICE).logout(undefined, true);
    return throwError(err);
  }

  private refreshToken(refreshToken: string, request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (!this.refreshingInProgress) {
      this.refreshingInProgress = true;
      this.accessTokenSubject.next(null);

      return from(this.injector.get<JwtAuthService>(AUTH_SERVICE).getRefreshToken(refreshToken)).pipe(
        switchMap((res) => {
          this.refreshingInProgress = false;
          this.accessTokenSubject.next(res?.accessToken!);
          // repeat failed request with new token
          return next.handle(this.addAuthorizationHeader(request, res?.accessToken!));
        })
      );
    } else {
      // wait while getting new token
      return this.accessTokenSubject.pipe(
        filter(token => token !== null),
        take(1),
        switchMap(token => {
          // repeat failed request with new token
          return next.handle(this.addAuthorizationHeader(request, token!));
        }));
    }
  }
}
