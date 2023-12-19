import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { API_URL, apiUrlKey, injectState } from '@stewie/framework';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { ChangelogAppModel, ProblemDetails } from '../models';

@Injectable()
export class ChangelogApiService {
  
  private apiUrl = injectState(API_URL, apiUrlKey);
  private rootUrl = this.apiUrl ?? '';

  constructor(private http: HttpClient) { }

  static readonly LatestPath = '/changelog/latest';

  latest$Response(params: {
    channel?: string | null  
  }, options?: RequestOptions): Observable<StrictHttpResponse<ProblemDetails>> {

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
        return r as StrictHttpResponse<ProblemDetails>;
      })
    );
  }

  latest(params: {
    channel?: string | null  
  }, options?: RequestOptions): Observable<ProblemDetails> {

    return this.latest$Response(params, options).pipe(
      map((r: StrictHttpResponse<ProblemDetails>) => r.body as ProblemDetails)
    );
  }
  static readonly IdsPath = '/changelog/ids';

  ids$Response(params: {
    channel?: string | null  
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
    channel?: string | null  
  }, options?: RequestOptions): Observable<number[]> {

    return this.ids$Response(params, options).pipe(
      map((r: StrictHttpResponse<number[]>) => r.body as number[])
    );
  }
  static readonly ListPath = '/changelog/list';

  list$Response(params: {
    channel?: string | null  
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
    channel?: string | null  
  }, options?: RequestOptions): Observable<ChangelogAppModel[]> {

    return this.list$Response(params, options).pipe(
      map((r: StrictHttpResponse<ChangelogAppModel[]>) => r.body as ChangelogAppModel[])
    );
  }
  static readonly DetailPath = '/changelog/detail';

  detail$Response(params: {
    id: number  
  }, options?: RequestOptions): Observable<StrictHttpResponse<ProblemDetails>> {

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
        return r as StrictHttpResponse<ProblemDetails>;
      })
    );
  }

  detail(params: {
    id: number  
  }, options?: RequestOptions): Observable<ProblemDetails> {

    return this.detail$Response(params, options).pipe(
      map((r: StrictHttpResponse<ProblemDetails>) => r.body as ProblemDetails)
    );
  }
  static readonly DetailPath = '/changelog/detail';

  detail$Response(params: {
    id: number  
  }, options?: RequestOptions): Observable<StrictHttpResponse<ProblemDetails>> {

    const rb = new RequestBuilder(this.rootUrl, ChangelogApiService.DetailPath, 'get');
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
        return r as StrictHttpResponse<ProblemDetails>;
      })
    );
  }

  detail(params: {
    id: number  
  }, options?: RequestOptions): Observable<ProblemDetails> {

    return this.detail$Response(params, options).pipe(
      map((r: StrictHttpResponse<ProblemDetails>) => r.body as ProblemDetails)
    );
  }
}
