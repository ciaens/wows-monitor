import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { API_URL, apiUrlKey, injectState } from '@stewie/framework';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { MatchHistoryExportMode } from '../enums';
import { MatchListRequest, ProblemDetails, SelectItem } from '../models';

@Injectable()
export class MatchHistoryApiService {
  
  private apiUrl = injectState(API_URL, apiUrlKey);
  private rootUrl = this.apiUrl ?? '';

  constructor(private http: HttpClient) { }

  static readonly ListPath = '/match-history/list';

  list$Response(params: {
    body: MatchListRequest  
  }, options?: RequestOptions): Observable<StrictHttpResponse<ProblemDetails>> {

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
        return r as StrictHttpResponse<ProblemDetails>;
      })
    );
  }

  list(params: {
    body: MatchListRequest  
  }, options?: RequestOptions): Observable<ProblemDetails> {

    return this.list$Response(params, options).pipe(
      map((r: StrictHttpResponse<ProblemDetails>) => r.body as ProblemDetails)
    );
  }
  static readonly ExportPath = '/match-history/export';

  export$Response(params: {
    body: MatchListRequest  
    exportMode: MatchHistoryExportMode  
  }, options?: RequestOptions): Observable<StrictHttpResponse<ProblemDetails>> {

    const rb = new RequestBuilder(this.rootUrl, MatchHistoryApiService.ExportPath, 'post');
    if (params) {
      rb.body(params['body'], 'application/json');
      rb.query('exportMode', params['exportMode'], {});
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

  export(params: {
    body: MatchListRequest  
    exportMode: MatchHistoryExportMode  
  }, options?: RequestOptions): Observable<ProblemDetails> {

    return this.export$Response(params, options).pipe(
      map((r: StrictHttpResponse<ProblemDetails>) => r.body as ProblemDetails)
    );
  }
  static readonly MapsPath = '/match-history/maps';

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
  static readonly ShipsPath = '/match-history/ships';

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
