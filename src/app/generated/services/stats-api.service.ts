import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { API_URL, apiUrlKey, injectState } from '@stewie/framework';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { ArenaInfo, MatchAppModel } from '../models';

@Injectable()
export class StatsApiService {
  
  private apiUrl = injectState(API_URL, apiUrlKey);
  private rootUrl = this.apiUrl ?? '';

  constructor(private http: HttpClient) { }

  static readonly SendStatsPath = '/stats';

  sendStats$Response(params: {
    body: ArenaInfo  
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
    body: ArenaInfo  
  }, options?: RequestOptions): Observable<MatchAppModel> {

    return this.sendStats$Response(params, options).pipe(
      map((r: StrictHttpResponse<MatchAppModel>) => r.body as MatchAppModel)
    );
  }
  static readonly RefreshStatsPath = '/refresh-stats';

  refreshStats$Response(params: {
    matchId: number  
    token: string  
    accountName: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<void>> {

    const rb = new RequestBuilder(this.rootUrl, StatsApiService.RefreshStatsPath, 'post');
    if (params) {
      rb.query('matchId', params['matchId'], {});
      rb.query('token', params['token'], {});
      rb.query('accountName', params['accountName'], {});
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

  refreshStats(params: {
    matchId: number  
    token: string  
    accountName: string  
  }, options?: RequestOptions): Observable<void> {

    return this.refreshStats$Response(params, options).pipe(
      map((r: StrictHttpResponse<void>) => r.body as void)
    );
  }
}
