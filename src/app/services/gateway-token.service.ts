import { Inject, Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { WebConnectApiService } from '@generated/services/web-connect-api.service';
import { JwtAuthService } from '@services/jwt-auth.service';
import { SettingsService } from '@services/settings.service';
import { AUTH_SERVICE } from '@stewie/framework';
import { firstValueFrom, Subject } from 'rxjs';

@Injectable()
export class GatewayTokenService {

  private _tokenChanged$ = new Subject<string>();
  tokenChanged$ = this._tokenChanged$.asObservable();

  constructor(private settings: SettingsService,
              private webConnect: WebConnectApiService,
              @Inject(AUTH_SERVICE) private authService: JwtAuthService) {
    // this.authService.isAuthenticated$.subscribe(() => {
    //   this.settings.form.signalRToken.setValue(null);
    // });
  }

  async getToken() {
    await this.settings.waitForInitialized();
    let token = this.settings.form.signalRToken.value;

    if (!token || (environment.desktop && this.authService.isAuthenticated) || (environment.browser && this.authService.isAuthenticated && !token)) {
      token = await firstValueFrom(this.webConnect.token());
      if (this.settings.form.signalRToken.value != token) {
        this.settings.form.signalRToken.setValue(token);
      }
    }

    return token;
  }

  setToken(token: string) {
    this.settings.form.signalRToken.setValue(token, {emitEvent: false});
    this.settings.save(true, true).subscribe();
    this._tokenChanged$.next(token);
  }
}
