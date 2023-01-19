import { APP_BASE_HREF } from '@angular/common';
import { Injectable, Inject, Optional } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { API_URL } from '../api-url.token';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
import { SignalRModelDummy } from '../models';

@Injectable()
export class SignalRApiService {
  
  private rootUrl: string;

  constructor(@Optional() @Inject(APP_BASE_HREF) baseHref: string | undefined,
              @Inject(API_URL) apiUrl: string, 
              private http: HttpClient) {
    this.rootUrl = apiUrl ?? baseHref ?? ''
  }

  static readonly DummyPath = '/signalr-dummy/get';

  dummy$Response(params?: {
  }, options?: RequestOptions): Observable<StrictHttpResponse<SignalRModelDummy>> {

    const rb = new RequestBuilder(this.rootUrl, SignalRApiService.DummyPath, 'get');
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
        return r as StrictHttpResponse<SignalRModelDummy>;
      })
    );
  }

  dummy(params?: {
  }, options?: RequestOptions): Observable<SignalRModelDummy> {

    return this.dummy$Response(params, options).pipe(
      map((r: StrictHttpResponse<SignalRModelDummy>) => r.body as SignalRModelDummy)
    );
  }
}
