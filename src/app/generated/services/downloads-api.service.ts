import { APP_BASE_HREF } from '@angular/common';
import { Injectable, Inject, Optional } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { API_URL } from '../api-url.token';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
@Injectable()
export class DownloadsApiService {
  
  private rootUrl: string;

  constructor(@Optional() @Inject(APP_BASE_HREF) baseHref: string | undefined,
              @Inject(API_URL) apiUrl: string, 
              private http: HttpClient) {
    this.rootUrl = apiUrl ?? baseHref ?? ''
  }

  static readonly LatestPath = '/downloads/latest';

  latest$Response(params: {
    channel?: string  
    platform?: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, DownloadsApiService.LatestPath, 'get');
    if (params) {
      rb.query('channel', params['channel'], {});
      rb.query('platform', params['platform'], {});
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

  latest(params: {
    channel?: string  
    platform?: string  
  }, options?: RequestOptions): Observable<Blob> {

    return this.latest$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
  static readonly PortablePath = '/downloads/portable';

  portable$Response(params?: {
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, DownloadsApiService.PortablePath, 'get');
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

  portable(params?: {
  }, options?: RequestOptions): Observable<Blob> {

    return this.portable$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
}
