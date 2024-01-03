import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { API_URL, apiUrlKey, injectState } from '@stewie/framework';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { Region } from '../enums';
import { ClanInfoAppModel, ClanSeasonAppModel, CWClanSearchAppModel, CWMatchAppModel, HistoryListRequest, PagedResult } from '../models';

@Injectable()
export class ClansApiService {
  
  private apiUrl = injectState(API_URL, apiUrlKey);
  private rootUrl = this.apiUrl ?? '';

  constructor(private http: HttpClient) { }

  static readonly AutocompletePath = '/clans/autocomplete';

  autocomplete$Response(params: {
    query: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<CWClanSearchAppModel[]>> {

    const rb = new RequestBuilder(this.rootUrl, ClansApiService.AutocompletePath, 'post');
    if (params) {
      rb.query('query', params['query'], {});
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
        return r as StrictHttpResponse<CWClanSearchAppModel[]>;
      })
    );
  }

  autocomplete(params: {
    query: string  
  }, options?: RequestOptions): Observable<CWClanSearchAppModel[]> {

    return this.autocomplete$Response(params, options).pipe(
      map((r: StrictHttpResponse<CWClanSearchAppModel[]>) => r.body as CWClanSearchAppModel[])
    );
  }
  static readonly ResolveIdsPath = '/clans/resolve-ids';

  resolveIds$Response(params: {
    ids: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<CWClanSearchAppModel[]>> {

    const rb = new RequestBuilder(this.rootUrl, ClansApiService.ResolveIdsPath, 'post');
    if (params) {
      rb.query('ids', params['ids'], {});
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
        return r as StrictHttpResponse<CWClanSearchAppModel[]>;
      })
    );
  }

  resolveIds(params: {
    ids: string  
  }, options?: RequestOptions): Observable<CWClanSearchAppModel[]> {

    return this.resolveIds$Response(params, options).pipe(
      map((r: StrictHttpResponse<CWClanSearchAppModel[]>) => r.body as CWClanSearchAppModel[])
    );
  }
  static readonly SeasonsPath = '/clans/seasons';

  seasons$Response(params: {
    region?: Region | null  
  }, options?: RequestOptions): Observable<StrictHttpResponse<ClanSeasonAppModel[]>> {

    const rb = new RequestBuilder(this.rootUrl, ClansApiService.SeasonsPath, 'get');
    if (params) {
      rb.query('region', params['region'], {});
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
        return r as StrictHttpResponse<ClanSeasonAppModel[]>;
      })
    );
  }

  seasons(params: {
    region?: Region | null  
  }, options?: RequestOptions): Observable<ClanSeasonAppModel[]> {

    return this.seasons$Response(params, options).pipe(
      map((r: StrictHttpResponse<ClanSeasonAppModel[]>) => r.body as ClanSeasonAppModel[])
    );
  }
  static readonly DetailPath = '/clans/detail/{id}';

  detail$Response(params: {
    id: number  
    seasonId?: number | null  
  }, options?: RequestOptions): Observable<StrictHttpResponse<ClanInfoAppModel>> {

    const rb = new RequestBuilder(this.rootUrl, ClansApiService.DetailPath, 'get');
    if (params) {
      rb.path('id', params['id'], {});
      rb.query('seasonId', params['seasonId'], {});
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
        return r as StrictHttpResponse<ClanInfoAppModel>;
      })
    );
  }

  detail(params: {
    id: number  
    seasonId?: number | null  
  }, options?: RequestOptions): Observable<ClanInfoAppModel> {

    return this.detail$Response(params, options).pipe(
      map((r: StrictHttpResponse<ClanInfoAppModel>) => r.body as ClanInfoAppModel)
    );
  }
  static readonly HistoryPath = '/clans/history';

  history$Response(params: {
    body: HistoryListRequest  
  }, options?: RequestOptions): Observable<StrictHttpResponse<PagedResult<CWMatchAppModel>>> {

    const rb = new RequestBuilder(this.rootUrl, ClansApiService.HistoryPath, 'post');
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
        return r as StrictHttpResponse<PagedResult<CWMatchAppModel>>;
      })
    );
  }

  history(params: {
    body: HistoryListRequest  
  }, options?: RequestOptions): Observable<PagedResult<CWMatchAppModel>> {

    return this.history$Response(params, options).pipe(
      map((r: StrictHttpResponse<PagedResult<CWMatchAppModel>>) => r.body as PagedResult<CWMatchAppModel>)
    );
  }
}
