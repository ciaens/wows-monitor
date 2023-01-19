import { APP_BASE_HREF } from '@angular/common';
import { Injectable, Inject, Optional } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { API_URL } from '../api-url.token';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { ChangelogAppModel } from '../models';

@Injectable()
export class ChangelogApiService {
  
  private rootUrl: string;

  constructor(@Optional() @Inject(APP_BASE_HREF) baseHref: string | undefined,
              @Inject(API_URL) apiUrl: string, 
              private http: HttpClient) {
    this.rootUrl = apiUrl ?? baseHref ?? ''
  }

  static readonly LatestPath = '/changelog/latest';

  latest$Response(params: {
    channel?: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<ChangelogAppModel>> {

    const rb = new RequestBuilder(this.rootUrl, ChangelogApiService.LatestPath, 'get');
    if (params) {
      rb.query('channel', params['channel'], {});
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
        return r as StrictHttpResponse<ChangelogAppModel>;
      })
    );
  }

  latest(params: {
    channel?: string  
  }, options?: RequestOptions): Observable<ChangelogAppModel> {

    return this.latest$Response(params, options).pipe(
      map((r: StrictHttpResponse<ChangelogAppModel>) => r.body as ChangelogAppModel)
    );
  }
  static readonly IdsPath = '/changelog/ids';

  ids$Response(params: {
    channel?: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<number[]>> {

    const rb = new RequestBuilder(this.rootUrl, ChangelogApiService.IdsPath, 'get');
    if (params) {
      rb.query('channel', params['channel'], {});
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
        return r as StrictHttpResponse<number[]>;
      })
    );
  }

  ids(params: {
    channel?: string  
  }, options?: RequestOptions): Observable<number[]> {

    return this.ids$Response(params, options).pipe(
      map((r: StrictHttpResponse<number[]>) => r.body as number[])
    );
  }
  static readonly ListPath = '/changelog/list';

  list$Response(params: {
    channel?: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<ChangelogAppModel[]>> {

    const rb = new RequestBuilder(this.rootUrl, ChangelogApiService.ListPath, 'get');
    if (params) {
      rb.query('channel', params['channel'], {});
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
        return r as StrictHttpResponse<ChangelogAppModel[]>;
      })
    );
  }

  list(params: {
    channel?: string  
  }, options?: RequestOptions): Observable<ChangelogAppModel[]> {

    return this.list$Response(params, options).pipe(
      map((r: StrictHttpResponse<ChangelogAppModel[]>) => r.body as ChangelogAppModel[])
    );
  }
  static readonly DetailPath = '/changelog/detail';

  detail$Response(params: {
    id: number  
  }, options?: RequestOptions): Observable<StrictHttpResponse<ChangelogAppModel>> {

    const rb = new RequestBuilder(this.rootUrl, ChangelogApiService.DetailPath, 'post');
    if (params) {
      rb.query('id', params['id'], {});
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
        return r as StrictHttpResponse<ChangelogAppModel>;
      })
    );
  }

  detail(params: {
    id: number  
  }, options?: RequestOptions): Observable<ChangelogAppModel> {

    return this.detail$Response(params, options).pipe(
      map((r: StrictHttpResponse<ChangelogAppModel>) => r.body as ChangelogAppModel)
    );
  }
}
