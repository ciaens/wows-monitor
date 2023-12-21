import { DefaultHttpClient, HttpClient, HttpRequest, HttpResponse, ILogger, TransferFormat } from '@microsoft/signalr';
import { WebSocketTransport } from '@microsoft/signalr/dist/esm/WebSocketTransport';
import { GatewayTokenService } from './gateway-token.service';

export class CustomWebSocketTransport extends WebSocketTransport {

  constructor(private gatewayTokenService: GatewayTokenService,
              httpClient: HttpClient, accessTokenFactory: (() => string | Promise<string>) | undefined, logger: ILogger) {
    super(httpClient, accessTokenFactory, logger, false, WebSocket, {});
  }

  override async connect(url: string, transferFormat: TransferFormat): Promise<void> {
    const gatewayToken = await this.gatewayTokenService.getToken();
    if (gatewayToken?.length > 0) {
      url += '&gateway_token=' + gatewayToken;
    }

    return super.connect(url, transferFormat);
  }
}

export class CustomDefaultHttpClient extends DefaultHttpClient {

  constructor(private gatewayTokenService: GatewayTokenService,
              logger: ILogger) {
    super(logger);
  }

  override async send(request: HttpRequest): Promise<HttpResponse> {
    const gatewayToken = await this.gatewayTokenService.getToken();
    if (gatewayToken?.length > 0) {
      request.url += '&gateway_token=' + gatewayToken;
    }

    request.headers = { ...request.headers, 'x-testing': 'testing' };

    return super.send(request);
  }
}
