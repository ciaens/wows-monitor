import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL, apiUrlKey, injectState } from '@stewie/framework/common';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { AppConfig } from '../models';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { StrictHttpResponse } from '../strict-http-response';

@Injectable()
export class ConfigApiService {

  private apiUrl = injectState(API_URL, apiUrlKey);
  private rootUrl = this.apiUrl ?? '';

  constructor(private http: HttpClient) { }

  static readonly DefaultPath = '/config/default';

  default$Response(params?: {
  }, options?: RequestOptions): Observable<StrictHttpResponse<AppConfig>> {

    const rb = new RequestBuilder(this.rootUrl, ConfigApiService.DefaultPath, 'get');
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
        return r as StrictHttpResponse<AppConfig>;
      })
    );
  }

  default(params?: {
  }, options?: RequestOptions): Observable<AppConfig> {

    return this.default$Response(params, options).pipe(
      map((r: StrictHttpResponse<AppConfig>) => r.body as AppConfig)
    );
  }
  static readonly GetPath = '/config/get';

  get$Response(params?: {
  }, options?: RequestOptions): Observable<StrictHttpResponse<AppConfig>> {

    const rb = new RequestBuilder(this.rootUrl, ConfigApiService.GetPath, 'get');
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
        return r as StrictHttpResponse<AppConfig>;
      })
    );
  }

  get(params?: {
  }, options?: RequestOptions): Observable<AppConfig> {

    return this.get$Response(params, options).pipe(
      map((r: StrictHttpResponse<AppConfig>) => r.body as AppConfig)
    );
  }
  static readonly SavePath = '/config/save';

  save$Response(params: {
    body: AppConfig
  }, options?: RequestOptions): Observable<StrictHttpResponse<string>> {

    const rb = new RequestBuilder(this.rootUrl, ConfigApiService.SavePath, 'post');
    if (params) {
      rb.body(params['body'], 'application/json');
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

  save(params: {
    body: AppConfig
  }, options?: RequestOptions): Observable<string> {

    return this.save$Response(params, options).pipe(
      map((r: StrictHttpResponse<string>) => r.body as string)
    );
  }
}
