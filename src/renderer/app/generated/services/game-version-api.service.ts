import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { API_URL, apiUrlKey, injectState } from '@stewie/framework';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { GameVersion } from '../models';

@Injectable()
export class GameVersionApiService {
  
  private apiUrl = injectState(API_URL, apiUrlKey);
  private rootUrl = this.apiUrl ?? '';

  constructor(private http: HttpClient) { }

  static readonly GetPath = '/game-version/get';

  get$Response(params?: {
  }, options?: RequestOptions): Observable<StrictHttpResponse<{ [key: number]: GameVersion }>> {

    const rb = new RequestBuilder(this.rootUrl, GameVersionApiService.GetPath, 'get');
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
        return r as StrictHttpResponse<{ [key: number]: GameVersion }>;
      })
    );
  }

  get(params?: {
  }, options?: RequestOptions): Observable<{ [key: number]: GameVersion }> {

    return this.get$Response(params, options).pipe(
      map((r: StrictHttpResponse<{ [key: number]: GameVersion }>) => r.body as { [key: number]: GameVersion })
    );
  }
}
