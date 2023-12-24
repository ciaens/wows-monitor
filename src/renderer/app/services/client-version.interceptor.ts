import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { APP_VERSION } from '../../common-providers';

@Injectable()
export class ClientVersionInterceptor implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const version = inject(APP_VERSION);

    return next.handle(req.clone({ setHeaders: { 'x-client-version': version } }));
  }

}
