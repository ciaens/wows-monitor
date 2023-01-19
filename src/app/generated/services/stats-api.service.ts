import { APP_BASE_HREF } from '@angular/common';
import { Injectable, Inject, Optional } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { API_URL } from '../api-url.token';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { Arenainfo, MatchAppModel, MatchInfoWorkItem } from '../models';

@Injectable()
export class StatsApiService {
  
  private rootUrl: string;

  constructor(@Optional() @Inject(APP_BASE_HREF) baseHref: string | undefined,
              @Inject(API_URL) apiUrl: string, 
              private http: HttpClient) {
    this.rootUrl = apiUrl ?? baseHref ?? ''
  }

  static readonly TestPath = '/stats-test';

  test$Response(params: {
    body: MatchInfoWorkItem  
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, StatsApiService.TestPath, 'post');
    if (params) {
      rb.body(params['body'], 'application/json');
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

  test(params: {
    body: MatchInfoWorkItem  
  }, options?: RequestOptions): Observable<Blob> {

    return this.test$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
  static readonly SendStatsPath = '/stats';

  sendStats$Response(params: {
    body: Arenainfo  
  }, options?: RequestOptions): Observable<StrictHttpResponse<MatchAppModel>> {

    const rb = new RequestBuilder(this.rootUrl, StatsApiService.SendStatsPath, 'post');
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
        return r as StrictHttpResponse<MatchAppModel>;
      })
    );
  }

  sendStats(params: {
    body: Arenainfo  
  }, options?: RequestOptions): Observable<MatchAppModel> {

    return this.sendStats$Response(params, options).pipe(
      map((r: StrictHttpResponse<MatchAppModel>) => r.body as MatchAppModel)
    );
  }
  static readonly RefreshStatsPath = '/refreshStats';

  refreshStats$Response(params: {
    matchId: number  
    token: string  
    accountName: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<Blob>> {

    const rb = new RequestBuilder(this.rootUrl, StatsApiService.RefreshStatsPath, 'post');
    if (params) {
      rb.query('matchId', params['matchId'], {});
      rb.query('token', params['token'], {});
      rb.query('accountName', params['accountName'], {});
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

  refreshStats(params: {
    matchId: number  
    token: string  
    accountName: string  
  }, options?: RequestOptions): Observable<Blob> {

    return this.refreshStats$Response(params, options).pipe(
      map((r: StrictHttpResponse<Blob>) => r.body as Blob)
    );
  }
}
