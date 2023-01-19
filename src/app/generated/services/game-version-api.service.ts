import { APP_BASE_HREF } from '@angular/common';
import { Injectable, Inject, Optional } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { API_URL } from '../api-url.token';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { Region } from '../enums';
import { GameVersion } from '../models';

@Injectable()
export class GameVersionApiService {
  
  private rootUrl: string;

  constructor(@Optional() @Inject(APP_BASE_HREF) baseHref: string | undefined,
              @Inject(API_URL) apiUrl: string, 
              private http: HttpClient) {
    this.rootUrl = apiUrl ?? baseHref ?? ''
  }

  static readonly GetPath = '/game-version/get';

  get$Response(params: {
    region: Region  
  }, options?: RequestOptions): Observable<StrictHttpResponse<GameVersion>> {

    const rb = new RequestBuilder(this.rootUrl, GameVersionApiService.GetPath, 'get');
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
        return r as StrictHttpResponse<GameVersion>;
      })
    );
  }

  get(params: {
    region: Region  
  }, options?: RequestOptions): Observable<GameVersion> {

    return this.get$Response(params, options).pipe(
      map((r: StrictHttpResponse<GameVersion>) => r.body as GameVersion)
    );
  }
}
