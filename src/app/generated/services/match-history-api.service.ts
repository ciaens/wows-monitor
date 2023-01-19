import { APP_BASE_HREF } from '@angular/common';
import { Injectable, Inject, Optional } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { API_URL } from '../api-url.token';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { MatchHistoryExportMode } from '../enums';
import { MatchAppModel, MatchListAppModel, MatchListRequest, PagedResult, SelectItem } from '../models';

@Injectable()
export class MatchHistoryApiService {
  
  private rootUrl: string;

  constructor(@Optional() @Inject(APP_BASE_HREF) baseHref: string | undefined,
              @Inject(API_URL) apiUrl: string, 
              private http: HttpClient) {
    this.rootUrl = apiUrl ?? baseHref ?? ''
  }

  static readonly ListPath = '/matchhistory/list';

  list$Response(params: {
    body: MatchListRequest  
  }, options?: RequestOptions): Observable<StrictHttpResponse<PagedResult<MatchListAppModel>>> {

    const rb = new RequestBuilder(this.rootUrl, MatchHistoryApiService.ListPath, 'post');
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
        return r as StrictHttpResponse<PagedResult<MatchListAppModel>>;
      })
    );
  }

  list(params: {
    body: MatchListRequest  
  }, options?: RequestOptions): Observable<PagedResult<MatchListAppModel>> {

    return this.list$Response(params, options).pipe(
      map((r: StrictHttpResponse<PagedResult<MatchListAppModel>>) => r.body as PagedResult<MatchListAppModel>)
    );
  }
  static readonly ExportPath = '/matchhistory/export';

  export$Response(params: {
    body: MatchListRequest  
    exportMode: MatchHistoryExportMode  
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, MatchHistoryApiService.ExportPath, 'post');
    if (params) {
      rb.body(params['body'], 'application/json');
      rb.query('exportMode', params['exportMode'], {});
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

  export(params: {
    body: MatchListRequest  
    exportMode: MatchHistoryExportMode  
  }, options?: RequestOptions): Observable<Blob> {

    return this.export$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
  static readonly DetailPath = '/matchhistory/detail/{id}';

  detail$Response(params: {
    id: number  
  }, options?: RequestOptions): Observable<StrictHttpResponse<MatchAppModel>> {

    const rb = new RequestBuilder(this.rootUrl, MatchHistoryApiService.DetailPath, 'post');
    if (params) {
      rb.path('id', params['id'], {});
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
        return r as StrictHttpResponse<MatchAppModel>;
      })
    );
  }

  detail(params: {
    id: number  
  }, options?: RequestOptions): Observable<MatchAppModel> {

    return this.detail$Response(params, options).pipe(
      map((r: StrictHttpResponse<MatchAppModel>) => r.body as MatchAppModel)
    );
  }
  static readonly MapsPath = '/matchhistory/maps';

  maps$Response(params?: {
  }, options?: RequestOptions): Observable<StrictHttpResponse<SelectItem[]>> {

    const rb = new RequestBuilder(this.rootUrl, MatchHistoryApiService.MapsPath, 'get');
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
        return r as StrictHttpResponse<SelectItem[]>;
      })
    );
  }

  maps(params?: {
  }, options?: RequestOptions): Observable<SelectItem[]> {

    return this.maps$Response(params, options).pipe(
      map((r: StrictHttpResponse<SelectItem[]>) => r.body as SelectItem[])
    );
  }
  static readonly ShipsPath = '/matchhistory/ships';

  ships$Response(params?: {
  }, options?: RequestOptions): Observable<StrictHttpResponse<SelectItem[]>> {

    const rb = new RequestBuilder(this.rootUrl, MatchHistoryApiService.ShipsPath, 'get');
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
        return r as StrictHttpResponse<SelectItem[]>;
      })
    );
  }

  ships(params?: {
  }, options?: RequestOptions): Observable<SelectItem[]> {

    return this.ships$Response(params, options).pipe(
      map((r: StrictHttpResponse<SelectItem[]>) => r.body as SelectItem[])
    );
  }
}
