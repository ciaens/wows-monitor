import { APP_BASE_HREF } from '@angular/common';
import { Injectable, Inject, Optional } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { API_URL } from '../api-url.token';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { ProfileAppModel } from '../models';

@Injectable()
export class ProfileApiService {
  
  private rootUrl: string;

  constructor(@Optional() @Inject(APP_BASE_HREF) baseHref: string | undefined,
              @Inject(API_URL) apiUrl: string, 
              private http: HttpClient) {
    this.rootUrl = apiUrl ?? baseHref ?? ''
  }

  static readonly GetPath = '/profile/get';

  get$Response(params?: {
  }, options?: RequestOptions): Observable<StrictHttpResponse<ProfileAppModel>> {

    const rb = new RequestBuilder(this.rootUrl, ProfileApiService.GetPath, 'get');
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
        return r as StrictHttpResponse<ProfileAppModel>;
      })
    );
  }

  get(params?: {
  }, options?: RequestOptions): Observable<ProfileAppModel> {

    return this.get$Response(params, options).pipe(
      map((r: StrictHttpResponse<ProfileAppModel>) => r.body as ProfileAppModel)
    );
  }
  static readonly SetPublicPath = '/profile/setPublic';

  setPublic$Response(params: {
    accountId: number  
    value: boolean  
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, ProfileApiService.SetPublicPath, 'post');
    if (params) {
      rb.query('accountId', params['accountId'], {});
      rb.query('value', params['value'], {});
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

  setPublic(params: {
    accountId: number  
    value: boolean  
  }, options?: RequestOptions): Observable<Blob> {

    return this.setPublic$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
  static readonly SetPrimaryPath = '/profile/setPrimary';

  setPrimary$Response(params: {
    accountId: number  
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, ProfileApiService.SetPrimaryPath, 'post');
    if (params) {
      rb.query('accountId', params['accountId'], {});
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

  setPrimary(params: {
    accountId: number  
  }, options?: RequestOptions): Observable<Blob> {

    return this.setPrimary$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
  static readonly SetSyncSettingsPath = '/profile/setSyncSettings';

  setSyncSettings$Response(params: {
    syncSettings: boolean  
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, ProfileApiService.SetSyncSettingsPath, 'post');
    if (params) {
      rb.query('syncSettings', params['syncSettings'], {});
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

  setSyncSettings(params: {
    syncSettings: boolean  
  }, options?: RequestOptions): Observable<Blob> {

    return this.setSyncSettings$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
  static readonly DeleteWgAccountPath = '/profile/deleteWgAccount';

  deleteWgAccount$Response(params: {
    accountId: number  
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, ProfileApiService.DeleteWgAccountPath, 'post');
    if (params) {
      rb.query('accountId', params['accountId'], {});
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

  deleteWgAccount(params: {
    accountId: number  
  }, options?: RequestOptions): Observable<Blob> {

    return this.deleteWgAccount$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
  static readonly DeletePatreonAccountPath = '/profile/deletePatreonAccount';

  deletePatreonAccount$Response(params?: {
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, ProfileApiService.DeletePatreonAccountPath, 'post');
    if (params) {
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

  deletePatreonAccount(params?: {
  }, options?: RequestOptions): Observable<Blob> {

    return this.deletePatreonAccount$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
}
