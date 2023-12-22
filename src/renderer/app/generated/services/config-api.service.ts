import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { API_URL, apiUrlKey, injectState } from '@stewie/framework';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { AppConfig } from '../models';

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
  }, options?: RequestOptions): Observable<StrictHttpResponse<void>> {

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
        return r as StrictHttpResponse<void>;
      })
    );
  }

  save(params: {
    body: AppConfig  
  }, options?: RequestOptions): Observable<void> {

    return this.save$Response(params, options).pipe(
      map((r: StrictHttpResponse<void>) => r.body as void)
    );
  }
}
