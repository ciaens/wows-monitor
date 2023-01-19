import { APP_BASE_HREF } from '@angular/common';
import { Injectable, Inject, Optional } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { API_URL } from '../api-url.token';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { Region } from '../enums';
import { CustomUserInfoResult, TokenAppModel } from '../models';

@Injectable()
export class IdentityApiService {
  
  private rootUrl: string;

  constructor(@Optional() @Inject(APP_BASE_HREF) baseHref: string | undefined,
              @Inject(API_URL) apiUrl: string, 
              private http: HttpClient) {
    this.rootUrl = apiUrl ?? baseHref ?? ''
  }

  static readonly LoginPath = '/identity/login/{region}';

  login$Response(params: {
    region: Region  
    device_id: string  
    device_name: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, IdentityApiService.LoginPath, 'get');
    if (params) {
      rb.path('region', params['region'], {});
      rb.query('device_id', params['device_id'], {});
      rb.query('device_name', params['device_name'], {});
    }

    return this.http.request(rb.build({
      responseType: 'blob',
      accept: 'application/octet-stream',
      reportProgress: options?.reportProgress,
      withCredentials: options?.withCredentials,
      extraHeaders: options?.extraHeaders
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<Blob>;
      })
    );
  }

  login(params: {
    region: Region  
    device_id: string  
    device_name: string  
  }, options?: RequestOptions): Observable<Blob> {

    return this.login$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
  static readonly ConnectWithWargamingPath = '/identity/redirect/wargaming';

  connectWithWargaming$Response(params: {
    device_id: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, IdentityApiService.ConnectWithWargamingPath, 'get');
    if (params) {
      rb.query('device_id', params['device_id'], {});
    }

    return this.http.request(rb.build({
      responseType: 'blob',
      accept: 'application/octet-stream',
      reportProgress: options?.reportProgress,
      withCredentials: options?.withCredentials,
      extraHeaders: options?.extraHeaders
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<Blob>;
      })
    );
  }

  connectWithWargaming(params: {
    device_id: string  
  }, options?: RequestOptions): Observable<Blob> {

    return this.connectWithWargaming$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
  static readonly LoginPatreonPath = '/identity/external/login-patreon';

  loginPatreon$Response(params: {
    returnUrl?: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, IdentityApiService.LoginPatreonPath, 'get');
    if (params) {
      rb.query('returnUrl', params['returnUrl'], {});
    }

    return this.http.request(rb.build({
      responseType: 'blob',
      accept: 'application/octet-stream',
      reportProgress: options?.reportProgress,
      withCredentials: options?.withCredentials,
      extraHeaders: options?.extraHeaders
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<Blob>;
      })
    );
  }

  loginPatreon(params: {
    returnUrl?: string  
  }, options?: RequestOptions): Observable<Blob> {

    return this.loginPatreon$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
  static readonly LoginWithPatreonPath = '/identity/external/patreon';

  loginWithPatreon$Response(params: {
    returnUrl?: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, IdentityApiService.LoginWithPatreonPath, 'get');
    if (params) {
      rb.query('returnUrl', params['returnUrl'], {});
    }

    return this.http.request(rb.build({
      responseType: 'blob',
      accept: 'application/octet-stream',
      reportProgress: options?.reportProgress,
      withCredentials: options?.withCredentials,
      extraHeaders: options?.extraHeaders
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<Blob>;
      })
    );
  }

  loginWithPatreon(params: {
    returnUrl?: string  
  }, options?: RequestOptions): Observable<Blob> {

    return this.loginWithPatreon$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
  static readonly RefreshTokenPath = '/identity/refresh-token';

  refreshToken$Response(params: {
    refreshToken: string  
    deviceId: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<TokenAppModel>> {

    const rb = new RequestBuilder(this.rootUrl, IdentityApiService.RefreshTokenPath, 'get');
    if (params) {
      rb.query('refreshToken', params['refreshToken'], {});
      rb.query('deviceId', params['deviceId'], {});
    }

    return this.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      reportProgress: options?.reportProgress,
      withCredentials: options?.withCredentials,
      extraHeaders: options?.extraHeaders
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<TokenAppModel>;
      })
    );
  }

  refreshToken(params: {
    refreshToken: string  
    deviceId: string  
  }, options?: RequestOptions): Observable<TokenAppModel> {

    return this.refreshToken$Response(params, options).pipe(
      map((r: StrictHttpResponse<TokenAppModel>) => r.body as TokenAppModel)
    );
  }
  static readonly LogoutPath = '/identity/logout';

  logout$Response(params: {
    deviceId: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<void>> {

    const rb = new RequestBuilder(this.rootUrl, IdentityApiService.LogoutPath, 'get');
    if (params) {
      rb.query('deviceId', params['deviceId'], {});
    }

    return this.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      reportProgress: options?.reportProgress,
      withCredentials: options?.withCredentials,
      extraHeaders: options?.extraHeaders
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<void>;
      })
    );
  }

  logout(params: {
    deviceId: string  
  }, options?: RequestOptions): Observable<void> {

    return this.logout$Response(params, options).pipe(
      map((r: StrictHttpResponse<void>) => r.body as void)
    );
  }
  static readonly UserInfoPath = '/identity/userinfo';

  userInfo$Response(params?: {
  }, options?: RequestOptions): Observable<StrictHttpResponse<CustomUserInfoResult>> {

    const rb = new RequestBuilder(this.rootUrl, IdentityApiService.UserInfoPath, 'get');
    if (params) {
    }

    return this.http.request(rb.build({
      responseType: 'json',
      accept: 'application/json',
      reportProgress: options?.reportProgress,
      withCredentials: options?.withCredentials,
      extraHeaders: options?.extraHeaders
    })).pipe(
      filter((r: any) => r instanceof HttpResponse),
      map((r: HttpResponse<any>) => {
        return r as StrictHttpResponse<CustomUserInfoResult>;
      })
    );
  }

  userInfo(params?: {
  }, options?: RequestOptions): Observable<CustomUserInfoResult> {

    return this.userInfo$Response(params, options).pipe(
      map((r: StrictHttpResponse<CustomUserInfoResult>) => r.body as CustomUserInfoResult)
    );
  }
}
