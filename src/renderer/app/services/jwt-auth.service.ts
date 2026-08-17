import { inject, Injectable, Renderer2, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Region } from '@generated/enums/region';
import { TokenAppModel } from '@generated/models';
import { CustomUserInfoResult } from '@generated/models/custom-user-info-result';
import { IdentityApiService } from '@generated/services/identity-api.service';
import { DEVICE_UUID_SERVICE } from '@services/device-uuid.service';
import { API_URL, AuthEvent, type AuthService, MESSAGING, UserUpdatedEvent } from '@stewie/framework/common';
import { BehaviorSubject, firstValueFrom, Observable, Subject } from 'rxjs';


@Injectable()
export class JwtAuthService implements AuthService {

  private readonly userInfoSubject = new BehaviorSubject<CustomUserInfoResult | null>(null);
  private readonly isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private readonly isLoadedSubject = new BehaviorSubject(false);

  // typed non-null to satisfy the framework AuthService interface; may emit null when logged out
  readonly userInfo$ = this.userInfoSubject.asObservable() as Observable<CustomUserInfoResult>;
  readonly isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  readonly isLoaded$ = this.isLoadedSubject.asObservable();

  readonly userInfo = toSignal(this.userInfoSubject.asObservable()) as Signal<CustomUserInfoResult | undefined>;
  readonly isAuthenticated = toSignal(this.isAuthenticatedSubject.asObservable());
  readonly isLoaded = toSignal(this.isLoadedSubject.asObservable());

  private readonly eventsSubject = new Subject<AuthEvent>();
  readonly events$ = this.eventsSubject.asObservable();

  private windowRef?: Window | null;
  private listener?: () => void;
  private lastUrl?: string | null = null;


  private readonly apiUrl = inject(API_URL);
  private readonly messaging = inject(MESSAGING);
  private readonly identityApi = inject(IdentityApiService);
  private readonly uuid = inject(DEVICE_UUID_SERVICE);

  constructor() {
    this.getRefreshToken()
      .then(() => this.loadUserInfo())
      .catch(() => this.loadUserInfo());
  }

  get token() {
    return sessionStorage.getItem('token');
  }

  get refreshToken() {
    return localStorage.getItem('refreshToken');
  }

  set token(value) {
    sessionStorage.setItem('token', value!);
  }

  set refreshToken(value) {
    localStorage.setItem('refreshToken', value!);
  }

  isInAnyRole(roles?: string[] | null): boolean {
    return !!roles?.some(r => this.isInRole(r));
  }

  isInRole(role: string): boolean {
    return this.userInfoSubject.value?.roles?.includes(role.toLowerCase()) ?? false;
  }

  async loadUserInfo() {
    this.isLoadedSubject.next(false);

    try {
      const userInfo = await firstValueFrom(this.identityApi.userInfo());
      if (userInfo.roles) {
        userInfo.roles = userInfo.roles.map(role => role.toLowerCase());
      }

      this.userInfoSubject.next(userInfo);
      this.eventsSubject.next(new UserUpdatedEvent(userInfo));
      this.isAuthenticatedSubject.next(userInfo.isAuthenticated);
      this.isLoadedSubject.next(true);
      return userInfo;
    } catch (error) {
      this.userInfoSubject.next(null);
      this.isAuthenticatedSubject.next(false);
      this.isLoadedSubject.next(true);
      return null;
    }
  }

  async login(model: { renderer: Renderer2, region: Region }) {
    const deviceId = await this.uuid.getUuid();
    let url = this.apiUrl + `/identity/connect/wargaming/${model.region}?opener=` + encodeURIComponent(window.location.origin);
    url += '&deviceId=' + encodeURIComponent(deviceId);

    if (this.isAuthenticated()) {
      await this.getRefreshToken(this.refreshToken!);
      url += '&Authorization=' + this.token;
    }

    const features = this.getFeatures();

    return new Promise<CustomUserInfoResult | null>((resolve, reject) => {
      if (this.listener) {
        this.listener();
      }

      this.listener = model.renderer.listen('window', 'message', (event) => {
        if (event.origin !== this.apiUrl || event.data.type !== 'auth-callback') {
          return;
        }

        this.windowRef?.close();
        this.windowRef = null;

        if (event.data.error) {
          this.messaging.error({
            detail: event.data.error,
            summary: event.data.error
          });
          resolve(null);
        } else {
          const tokenResponse = event.data as TokenAppModel;
          this.token = tokenResponse.accessToken;
          this.refreshToken = tokenResponse.refreshToken;
          this.loadUserInfo()
            .then(result => resolve(result));
        }
      });

      if (this.windowRef === null || this.windowRef?.closed) {
        this.windowRef = window.open(url, 'monitor-auth', features);
      } else if (this.lastUrl !== url) {
        this.lastUrl = url;
        this.windowRef = window.open(url, 'monitor-auth', features);
        this.windowRef?.focus();
      } else {
        this.windowRef?.focus();
      }
    });
  }

  async logout(redirectUrl?: string, onlyLocal: boolean = false) {

    if (onlyLocal) {
      sessionStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      await this.loadUserInfo();
    }

    const deviceId = await this.uuid.getUuid();

    try {
      await firstValueFrom(this.identityApi.logoutDevice({ deviceId }));
    }
    catch {}

    sessionStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    await this.loadUserInfo();
  }

  async connectPatreon(renderer: Renderer2): Promise<any> {
    let url = this.apiUrl + `/identity/patreon/connect?opener=` + window.location.origin;
    url += '&device_id=' + await this.uuid.getUuid();
    url += '&access_token=' + this.token;

    const features = this.getFeatures();

    return new Promise<any>((resolve, reject) => {
      if (this.listener) {
        this.listener();
      }

      this.listener = renderer.listen('window', 'message', (event) => {
        if (event.origin !== this.apiUrl || event.data.type !== 'auth-callback') {
          return;
        }

        this.windowRef?.close();
        this.windowRef = null;

        if (event.data.error) {
          this.messaging.error({
            detail: event.data.error,
            summary: event.data.error
          });
          reject('Failure during patreon connect');
        }

        resolve(null);
      });

      if (this.windowRef === null || this.windowRef?.closed) {
        this.windowRef = window.open(url, 'patreon-auth', features);
      } else if (this.lastUrl !== url) {
        this.lastUrl = url;
        this.windowRef = window.open(url, 'patreon-auth', features);
        this.windowRef?.focus();
      } else {
        this.windowRef?.focus();
      }
    });
  }

  async getRefreshToken(refreshToken?: string | null): Promise<TokenAppModel | null> {
    if (!refreshToken) {
      refreshToken = this.refreshToken;
    }
    if (!refreshToken) {
      return null;
    }

    const deviceId = await this.uuid.getUuid();

    try {
      const model = await firstValueFrom(this.identityApi.refreshToken({ refreshToken: refreshToken!, deviceId }));
      this.token = model.accessToken;
      this.refreshToken = model.refreshToken;
      return model;
    } catch (error) {
      await this.logout(undefined, true);
    }
    return null;
  }

  private getFeatures() {
    const width = Math.min(450, window.outerWidth);
    const height = Math.min(600, window.outerHeight);
    const x = window.screenX + ((window.outerWidth - width) / 2);
    const y = window.screenY + ((window.outerHeight - height) / 2);
    return `menubar=no,toolbar=no,frame=true,left=${x},top=${y},width=${width},height=${height}`;
  }
}
