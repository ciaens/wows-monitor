import { APP_BASE_HREF } from '@angular/common';
import { Injectable, Inject, Optional } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { API_URL } from '../api-url.token';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
@Injectable()
export class WebConnectApiService {
  
  private rootUrl: string;

  constructor(@Optional() @Inject(APP_BASE_HREF) baseHref: string | undefined,
              @Inject(API_URL) apiUrl: string, 
              private http: HttpClient) {
    this.rootUrl = apiUrl ?? baseHref ?? ''
  }

  static readonly TokenPath = '/gateway/token';

  token$Response(params?: {
  }, options?: RequestOptions): Observable<StrictHttpResponse<string>> {

    const rb = new RequestBuilder(this.rootUrl, WebConnectApiService.TokenPath, 'get');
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
        return r as StrictHttpResponse<string>;
      })
    );
  }

  token(params?: {
  }, options?: RequestOptions): Observable<string> {

    return this.token$Response(params, options).pipe(
      map((r: StrictHttpResponse<string>) => r.body as string)
    );
  }
  static readonly TokenImagePath = '/qr/image/{token}.png';

  tokenImage$Response(params: {
    token: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, WebConnectApiService.TokenImagePath, 'get');
    if (params) {
      rb.path('token', params['token'], {});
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

  tokenImage(params: {
    token: string  
  }, options?: RequestOptions): Observable<Blob> {

    return this.tokenImage$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
}
