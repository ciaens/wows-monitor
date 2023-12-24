import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { inject, Injectable, Injector } from '@angular/core';
import { JwtAuthService } from '@services/jwt-auth.service';
import { SettingsService } from '@services/settings.service';
import { AUTH_SERVICE } from '@stewie/framework';
import { Observable } from 'rxjs';


@Injectable()
export class ClientIdInterceptor implements HttpInterceptor {

  private readonly injector = inject(Injector);

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    if (req.url.includes('identity') || req.url.includes('config') || req.url.includes('assets'))
      return next.handle(req);

    const authService = this.injector.get<JwtAuthService>(AUTH_SERVICE);
    const settings = this.injector.get(SettingsService);

    const uuid = authService?.userInfo()?.uuid ?? settings?.form?.uuid?.value;

    if (uuid) {
      req = req.clone({ setHeaders: { 'x-clientId': uuid } });
    }

    return next.handle(req);
  }

}
