import { inject, Injectable } from '@angular/core';
import { WebConnectApiService } from '@generated/services/web-connect-api.service';
import { JwtAuthService } from '@services/jwt-auth.service';
import { SettingsService } from '@services/settings.service';
import { AUTH_SERVICE } from '@stewie/framework';
import { firstValueFrom, Subject } from 'rxjs';
import { IS_DESKTOP } from '../tokens';

@Injectable()
export class GatewayTokenService {
  private readonly isDesktop = inject(IS_DESKTOP);
  private readonly settingsService = inject(SettingsService);
  private readonly webConnectApi = inject(WebConnectApiService);
  private readonly authService = inject<JwtAuthService>(AUTH_SERVICE);

  private readonly tokenChangedSubject = new Subject<string | null>();
  readonly tokenChanged$ = this.tokenChangedSubject.asObservable();

  // Called in main.component.ts after settings are initialized
  constructor() { }

  async getToken(): Promise<string> {
    let token = this.settingsService.form.signalRToken.value;

    // Get the token from the api (stored in the user or randomly generated) if
    // A: Settings don't have a token
    // B: In app and authenticated, get the token from the api (stored in the user)
    // C: In browser, authenticated and token is empty

    if (!token || (this.isDesktop && this.authService.isAuthenticated()) || (!this.isDesktop && this.authService.isAuthenticated() && !token)) {
      token = await firstValueFrom(this.webConnectApi.token());
      if (this.settingsService.form.signalRToken.value != token) {
        this.settingsService.form.signalRToken.setValue(token);
      }
    }

    return token!;
  }

  setToken(token: string | null) {
    this.settingsService.form.signalRToken.setValue(token, {emitEvent: false});
    this.settingsService.save(true, true).subscribe();
    this.tokenChangedSubject.next(token);
  }
}
