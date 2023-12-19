import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { API_URL, apiUrlKey, injectState } from '@stewie/framework';
import { StrictHttpResponse } from '../strict-http-response';
import { RequestBuilder, RequestOptions } from '../request-builder';
import { Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';
@Injectable()
export class WebConnectApiService {
  
  private apiUrl = injectState(API_URL, apiUrlKey);
  private rootUrl = this.apiUrl ?? '';

  constructor(private http: HttpClient) { }

  static readonly TokenPath = '/gateway/token';

  token$Response(params?: {
  }, options?: RequestOptions): Observable<StrictHttpResponse<string>> {

    const rb = new RequestBuilder(this.rootUrl, WebConnectApiService.TokenPath, 'get');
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
        return r as StrictHttpResponse<string>;
      })
    );
  }

  token(params?: {
  }, options?: RequestOptions): Observable<string> {

    return this.token$Response(params, options).pipe(
      map((r: StrictHttpResponse<string>) => r.body as string)
    );
  }
  static readonly TokenImagePath = '/qr/image/{token}.png';

  tokenImage$Response(params: {
    token: string  
  }, options?: RequestOptions): Observable<StrictHttpResponse<void>> {

    const rb = new RequestBuilder(this.rootUrl, WebConnectApiService.TokenImagePath, 'get');
    if (params) {
      rb.path('token', params['token'], {});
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

  tokenImage(params: {
    token: string  
  }, options?: RequestOptions): Observable<void> {

    return this.tokenImage$Response(params, options).pipe(
      map((r: StrictHttpResponse<void>) => r.body as void)
    );
  }
}
