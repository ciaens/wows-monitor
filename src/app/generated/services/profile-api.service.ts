import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { API_URL, apiUrlKey, injectState } from '@stewie/framework';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { ProblemDetails, ProfileAppModel } from '../models';

@Injectable()
export class ProfileApiService {
  
  private apiUrl = injectState(API_URL, apiUrlKey);
  private rootUrl = this.apiUrl ?? '';

  constructor(private http: HttpClient) { }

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
  }, options?: RequestOptions): Observable<StrictHttpResponse<void>> {

    const rb = new RequestBuilder(this.rootUrl, ProfileApiService.SetPublicPath, 'post');
    if (params) {
      rb.query('accountId', params['accountId'], {});
      rb.query('value', params['value'], {});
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

  setPublic(params: {
    accountId: number  
    value: boolean  
  }, options?: RequestOptions): Observable<void> {

    return this.setPublic$Response(params, options).pipe(
      map((r: StrictHttpResponse<void>) => r.body as void)
    );
  }
  static readonly SetPrimaryPath = '/profile/setPrimary';

  setPrimary$Response(params: {
    accountId: number  
  }, options?: RequestOptions): Observable<StrictHttpResponse<void>> {

    const rb = new RequestBuilder(this.rootUrl, ProfileApiService.SetPrimaryPath, 'post');
    if (params) {
      rb.query('accountId', params['accountId'], {});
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

  setPrimary(params: {
    accountId: number  
  }, options?: RequestOptions): Observable<void> {

    return this.setPrimary$Response(params, options).pipe(
      map((r: StrictHttpResponse<void>) => r.body as void)
    );
  }
  static readonly SetSyncSettingsPath = '/profile/setSyncSettings';

  setSyncSettings$Response(params: {
    syncSettings: boolean  
  }, options?: RequestOptions): Observable<StrictHttpResponse<void>> {

    const rb = new RequestBuilder(this.rootUrl, ProfileApiService.SetSyncSettingsPath, 'post');
    if (params) {
      rb.query('syncSettings', params['syncSettings'], {});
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

  setSyncSettings(params: {
    syncSettings: boolean  
  }, options?: RequestOptions): Observable<void> {

    return this.setSyncSettings$Response(params, options).pipe(
      map((r: StrictHttpResponse<void>) => r.body as void)
    );
  }
  static readonly DeleteWgAccountPath = '/profile/deleteWgAccount';

  deleteWgAccount$Response(params: {
    accountId: number  
  }, options?: RequestOptions): Observable<StrictHttpResponse<ProblemDetails>> {

    const rb = new RequestBuilder(this.rootUrl, ProfileApiService.DeleteWgAccountPath, 'post');
    if (params) {
      rb.query('accountId', params['accountId'], {});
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
        return r as StrictHttpResponse<ProblemDetails>;
      })
    );
  }

  deleteWgAccount(params: {
    accountId: number  
  }, options?: RequestOptions): Observable<ProblemDetails> {

    return this.deleteWgAccount$Response(params, options).pipe(
      map((r: StrictHttpResponse<ProblemDetails>) => r.body as ProblemDetails)
    );
  }
  static readonly DeletePatreonAccountPath = '/profile/deletePatreonAccount';

  deletePatreonAccount$Response(params?: {
  }, options?: RequestOptions): Observable<StrictHttpResponse<void>> {

    const rb = new RequestBuilder(this.rootUrl, ProfileApiService.DeletePatreonAccountPath, 'post');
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
        return r as StrictHttpResponse<void>;
      })
    );
  }

  deletePatreonAccount(params?: {
  }, options?: RequestOptions): Observable<void> {

    return this.deletePatreonAccount$Response(params, options).pipe(
      map((r: StrictHttpResponse<void>) => r.body as void)
    );
  }
}
