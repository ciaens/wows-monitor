import { inject, Injectable, Renderer2 } from '@angular/core';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { Region } from '@generated/enums/region';
import { TokenAppModel } from '@generated/models';
import { CustomUserInfoResult } from '@generated/models/custom-user-info-result';
import { IdentityApiService } from '@generated/services/identity-api.service';
import { DEVICE_UUID_SERVICE } from '@services/device-uuid.service';
import { API_URL, MESSAGING } from '@stewie/framework';
import { AuthService } from '@stewie/framework/lib/auth/auth.service';
import { BehaviorSubject, Observable, of, Subscription } from 'rxjs';
import { fromPromise } from 'rxjs/internal/observable/innerFrom';
import { map, switchMap, tap } from 'rxjs/operators';

marker('uimessages.apiError.alreadyConnected.summary');
marker('uimessages.apiError.alreadyConnected.details');
marker('uimessages.apiError.wgError.summary');
marker('uimessages.apiError.wgError.details');

@Injectable()
export class JwtAuthService implements AuthService {

  private readonly userInfoSubject = new BehaviorSubject<CustomUserInfoResult | null>(null);
  private readonly isLoadedSubject = new BehaviorSubject(false);

  readonly userInfo$ = this.userInfoSubject.asObservable();

  private windowRef?: Window | null;
  private listener?: () => void;
  private lastUrl?: string | null = null;


  private readonly apiUrl = inject(API_URL);
  private readonly messaging = inject(MESSAGING);
  private readonly identityApi = inject(IdentityApiService);
  private readonly uuid = inject(DEVICE_UUID_SERVICE);

  constructor() {
    this.getRefreshToken().subscribe({
      next: () => this.loadUserInfo(),
      error: () => this.loadUserInfo()
    });
  }

  loadUserInfo() {
    this.loadUserInfo$().subscribe();
  }

  loadUserInfo$(): Observable<any> {
    this.isLoadedSubject.next(false);
    return this.identityApi.userInfo().pipe(
      tap({
        next: userInfo => {
          if (userInfo.roles) {
            userInfo.roles = userInfo.roles.map(role => role.toLowerCase());
          }

          this.userInfoSubject.next(userInfo);
          this.isLoadedSubject.next(true);
        },
        error: () => {
          this.userInfoSubject.next(null);
          this.isLoadedSubject.next(true);
        }
      })
    );
  }

  get isAuthenticated() {
    return this.userInfoSubject.value?.isAuthenticated ?? false;
  }

  get isAuthenticated$() {
    return this.userInfoSubject.pipe(map(u => u?.isAuthenticated ?? false));
  }

  get userInfo() {
    return this.userInfoSubject.value;
  }

  get isLoaded$() {
    return this.isLoadedSubject.asObservable();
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

  isInRole(role: string): boolean {
    return this.userInfoSubject.value?.roles?.includes(role.toLowerCase()) ?? false;
  }

  login(model: { renderer: Renderer2, region: Region }): Observable<any> {
    let url = this.apiUrl + `/identity/login/${model.region}?opener=` + window.location.origin;
    url += '&device_id=' + this.uuid.getUuid();

    const refreshObs = !this.isAuthenticated
      ? of(null)
      : this.getRefreshToken(this.refreshToken!).pipe(tap(() => {
        url += '&Authorization=' + this.token;
      }));

    const features = this.getFeatures();

    const windowObs = new Observable(sub => {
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
          this.messaging.error(event.data.error);
        } else {
          const tokenResponse = event.data as TokenAppModel;
          this.token = tokenResponse.token;
          this.refreshToken = tokenResponse.refreshToken;
          this.loadUserInfo();
        }


        sub.next();
        sub.complete();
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

    return refreshObs.pipe(switchMap(() => {
      return windowObs;
    }));
  }

  logout(redirectUrl?: string, onlyLocal: boolean = false): Subscription {
    if (onlyLocal) {
      sessionStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      this.loadUserInfo();
      return of().subscribe();
    }

    return fromPromise(this.uuid.getUuid())
      .pipe(switchMap(deviceId => this.identityApi.logoutDevice({ deviceId })))
      .subscribe(() => {
        sessionStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        this.loadUserInfo();
      });
  }

  connectPatreon(renderer: Renderer2): Observable<any> {
    let url = this.apiUrl + `/identity/external/login-patreon?opener=` + window.location.origin;
    url += '&device_id=' + this.uuid.getUuid();
    url += '&Authorization=' + this.token;

    const features = this.getFeatures();

    return new Observable(sub => {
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
          this.messaging.error(event.data.error);
        }

        sub.next();
        sub.complete();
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

  getRefreshToken(refreshToken?: string | null): Observable<TokenAppModel | null> {
    if (!refreshToken) {
      refreshToken = this.refreshToken;
    }
    if (!refreshToken) {
      return of(null);
    }

    return fromPromise(this.uuid.getUuid())
      .pipe(
        switchMap(deviceId => this.identityApi.refreshToken({ refreshToken: refreshToken!, deviceId })),
        tap({
          next: res => {
            this.token = res.token;
            this.refreshToken = res.refreshToken;
          },
          error: () => {
            this.logout(undefined, true);
          }
        })
      );
  }

  private getFeatures() {
    const width = Math.min(450, window.outerWidth);
    const height = Math.min(600, window.outerHeight);
    const x = window.screenX + ((window.outerWidth - width) / 2);
    const y = window.screenY + ((window.outerHeight - height) / 2);
    return `menubar=no,toolbar=no,frame=true,left=${x},top=${y},width=${width},height=${height}`;
  }
}
