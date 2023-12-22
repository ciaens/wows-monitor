import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { API_URL, apiUrlKey, injectState } from '@stewie/framework';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { Region } from '../enums';
import { CustomUserInfoResult, TokenAppModel } from '../models';

@Injectable()
export class IdentityApiService {
  
  private apiUrl = injectState(API_URL, apiUrlKey);
  private rootUrl = this.apiUrl ?? '';

  constructor(private http: HttpClient) { }

  static readonly WargamingConnectPath = '/identity/connect/wargaming/{region}';

  wargamingConnect$Response(params: {
    region: Region  
    deviceId: string  
    opener?: string | null  
    authorization?: string | null  
  }, options?: RequestOptions): Observable<StrictHttpResponse<void>> {

    const rb = new RequestBuilder(this.rootUrl, IdentityApiService.WargamingConnectPath, 'get');
    if (params) {
      rb.path('region', params['region'], {});
      rb.query('deviceId', params['deviceId'], {});
      rb.query('opener', params['opener'], {});
      rb.query('authorization', params['authorization'], {});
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

  wargamingConnect(params: {
    region: Region  
    deviceId: string  
    opener?: string | null  
    authorization?: string | null  
  }, options?: RequestOptions): Observable<void> {

    return this.wargamingConnect$Response(params, options).pipe(
      map((r: StrictHttpResponse<void>) => r.body as void)
    );
  }
  static readonly WargamingRedirectPath = '/identity/wargaming/redirect';

  wargamingRedirect$Response(params: {
    deviceId: string  
    opener?: string | null  
  }, options?: RequestOptions): Observable<StrictHttpResponse<void>> {

    const rb = new RequestBuilder(this.rootUrl, IdentityApiService.WargamingRedirectPath, 'get');
    if (params) {
      rb.query('deviceId', params['deviceId'], {});
      rb.query('opener', params['opener'], {});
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

  wargamingRedirect(params: {
    deviceId: string  
    opener?: string | null  
  }, options?: RequestOptions): Observable<void> {

    return this.wargamingRedirect$Response(params, options).pipe(
      map((r: StrictHttpResponse<void>) => r.body as void)
    );
  }
  static readonly PatreonConnectPath = '/identity/patreon/connect';

  patreonConnect$Response(params: {
    authorization: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<void>> {

    const rb = new RequestBuilder(this.rootUrl, IdentityApiService.PatreonConnectPath, 'get');
    if (params) {
      rb.query('authorization', params['authorization'], {});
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

  patreonConnect(params: {
    authorization: string  
  }, options?: RequestOptions): Observable<void> {

    return this.patreonConnect$Response(params, options).pipe(
      map((r: StrictHttpResponse<void>) => r.body as void)
    );
  }
  static readonly PatreonRedirectPath = '/identity/patreon/redirect';

  patreonRedirect$Response(params: {
    opener: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<void>> {

    const rb = new RequestBuilder(this.rootUrl, IdentityApiService.PatreonRedirectPath, 'get');
    if (params) {
      rb.query('opener', params['opener'], {});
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

  patreonRedirect(params: {
    opener: string  
  }, options?: RequestOptions): Observable<void> {

    return this.patreonRedirect$Response(params, options).pipe(
      map((r: StrictHttpResponse<void>) => r.body as void)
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
  static readonly LogoutDevicePath = '/identity/logout-device';

  logoutDevice$Response(params: {
    deviceId: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<void>> {

    const rb = new RequestBuilder(this.rootUrl, IdentityApiService.LogoutDevicePath, 'get');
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

  logoutDevice(params: {
    deviceId: string  
  }, options?: RequestOptions): Observable<void> {

    return this.logoutDevice$Response(params, options).pipe(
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
