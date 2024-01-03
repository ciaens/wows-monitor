import { inject, Injectable, isDevMode } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { marker } from '@biesbjerg/ngx-translate-extract-marker';
import { FetchingStatus } from '@generated/enums/fetching-status';
import { GatewayBaseService } from '@generated/hubs/gateway-base-service';
import { AppConfig } from '@generated/models/app-config';
import { GatewaySettings } from '@generated/models/gateway-settings';
import { HubConnection, HubConnectionBuilder, HubConnectionState, ILogger, LogLevel } from '@microsoft/signalr';
import { GatewayStatus } from '@models/gateway-status';
import { API_URL, AUTH_SERVICE, filterNotNull, MESSAGING } from '@stewie/framework';
import { BehaviorSubject, firstValueFrom, interval } from 'rxjs';
import { shareReplay, skipWhile, startWith, take } from 'rxjs/operators';
import { messagingKeys } from '../messaging-keys';
import { IS_DESKTOP } from '../tokens';
import { GatewayTokenService } from './gateway-token.service';
import { injectLogger } from './interfaces/logger';
import { JwtAuthService } from './jwt-auth.service';
import { SettingsService } from './settings.service';
import { CustomDefaultHttpClient, CustomWebSocketTransport } from './signalr-custom';

marker('enums.gatewayStatus.0')
marker('enums.gatewayStatus.1')
marker('enums.gatewayStatus.2')
marker('enums.gatewayStatus.3')
marker('enums.gatewayStatus.4')
marker('enums.gatewayStatus.5')
marker('enums.gatewayStatus.6')

@Injectable()
export class GatewayService extends GatewayBaseService {
  private readonly isDesktop = inject(IS_DESKTOP);
  private readonly apiUrl = inject(API_URL);
  private readonly settingsService = inject(SettingsService);
  private readonly messaging = inject(MESSAGING);
  private readonly gatewayTokenService = inject(GatewayTokenService);
  private readonly authService = inject<JwtAuthService>(AUTH_SERVICE);
  private readonly logger = injectLogger('GatewayService');

  private readonly settings?: GatewaySettings;
  private ownClientCount = 0;

  private gatewayStatusSubject = new BehaviorSubject(GatewayStatus.None);
  readonly gatewayStatus = toSignal(this.gatewayStatusSubject);
  readonly gatewayStatus$ = this.gatewayStatusSubject.pipe(shareReplay(1));

  override readonly fetchingStatus$ = this.updateFetchingStatusSubject.pipe(startWith(FetchingStatus.Idle));

  protected override async getConnection(): Promise<HubConnection | null> {
    const url = this.apiUrl + '/hub' + '?host=' + (this.isDesktop ? 'true' : 'false');

    const logger: ILogger = {
      log: (logLevel: LogLevel, message: string) => {
        if(isDevMode() && logLevel <= LogLevel.Debug)
          return;
        if(!isDevMode() && logLevel < LogLevel.Warning)
          return;

        switch (logLevel) {
          case LogLevel.Trace:
            this.logger.trace(message);
            break;
          case LogLevel.Debug:
            this.logger.debug(message);
            break;
          case LogLevel.Information:
            this.logger.info(message);
            break;
          case LogLevel.Warning:
            this.logger.warn(message);
            break;
          case LogLevel.Error:
            this.logger.error(message);
            break;
          case LogLevel.Critical:
            this.logger.fatal(message);
            break;
          case LogLevel.None:
            break;

        }
      }
    };

    const accessTokenFactory = () => this.authService.token ?? '';
    const httpClient = new CustomDefaultHttpClient(this.gatewayTokenService, logger);
    const transport = new CustomWebSocketTransport(this.gatewayTokenService, httpClient, accessTokenFactory, logger);

    return new HubConnectionBuilder()
      .withUrl(url, { accessTokenFactory, httpClient, transport, logger })
      .withAutomaticReconnect([0, 2000, 10000, 30000, 60000, 120000])
      .build();
  }

  // Called in main.component.ts after settings are initialized
  constructor() {
    super();

    this.settings = {
      liveUpdate: this.settingsService.form.livefeedConfig.liveUpdate.value!
    };

    // Reconnect when the group token changed
    this.gatewayTokenService.tokenChanged$.pipe(filterNotNull()).subscribe(() => {
      this.connect();
    });

    this.receiveConfig$.subscribe(appConfig => {
      this.settingsService.form.setValue(appConfig, { emitEvent: false, emitModelToViewChange: true });
      this.settingsService.save(true);
    });

    this.infoRequested$.subscribe(async () => {
      const info = await firstValueFrom(this.match$);
      if (info === null)
        return;

      await this.sendInfoToClients(info);
    });

    this.clientConnected$.subscribe(() => {
      this.messaging.success(messagingKeys.clientConnected);
      this.ownClientCount++;
    });

    this.clientDisconnected$.subscribe(() => {
      this.messaging.warn(messagingKeys.clientDisconnected);
      this.ownClientCount--;
    });

    this.hostConnected$.subscribe(() => {
      this.gatewayStatusSubject.next(GatewayStatus.HostConnected);
      this.messaging.success(messagingKeys.hostConnected);
    });

    this.hostDisconnected$.subscribe(() => {
      if (this.gatewayStatusSubject.value === GatewayStatus.HostConnected) {
        this.messaging.warn(messagingKeys.hostLost);
      } else {
        this.messaging.warn(messagingKeys.noHostPaired);
      }
      this.gatewayStatusSubject.next(GatewayStatus.HostDisconnected);
    });

    this.error$.subscribe(error => {
      this.logger.error(error, 'Gateway Api Error');
      this.updateFetchingStatusSubject.next(FetchingStatus.Idle);
      if (error.startsWith('apiError')) {
        this.messaging.error(messagingKeys.apiError.error(error));
      } else {
        this.messaging.error(messagingKeys.apiError.unknown);
      }
    });

    this.match$.pipe(filterNotNull()).subscribe(info => {
      this.messaging.success(messagingKeys.matchUpdated);
      this.updateFetchingStatusSubject.next(FetchingStatus.Fetched);
      if (this.isDesktop && this.ownClientCount > 0) {
        this.sendInfoToClients(info);
      }
    });
  }

  protected override onConnected() {
    if (this.isDesktop) {
      this.gatewayStatusSubject.next(GatewayStatus.Connected);
    } else {
      this.gatewayStatusSubject.next(this.settingsService.form.signalRToken.value ? GatewayStatus.HostDisconnected : GatewayStatus.NoToken);
    }

    this.sendCurrentSettings(this.settings);
  }

  protected override onReconnected(connectionId?: string | undefined) {
    if (this.isDesktop) {
      this.gatewayStatusSubject.next(GatewayStatus.Connected);
    } else {
      this.gatewayStatusSubject.next(this.settingsService.form.signalRToken.value ? GatewayStatus.HostDisconnected : GatewayStatus.NoToken);
    }
  }

  protected override onReconnecting(error?: Error | undefined) {
    this.gatewayStatusSubject.next(GatewayStatus.Reconnecting);
  }

  protected override onClose(error?: Error | undefined) {
    this.gatewayStatusSubject.next(GatewayStatus.Disconnected);
    this.updateFetchingStatusSubject.next(FetchingStatus.Idle);
  }

  protected override logError(msg: string, error?: any) {
    this.logger.error({err: error}, msg);
  }

  async sendConfigSave(config: AppConfig) {
    await firstValueFrom(interval(300).pipe(startWith(0), skipWhile(() => this.connection?.state !== HubConnectionState.Connected), take(1)));
    await this.sendConfig(config);
  }

  private async sendCurrentSettings(settings?: GatewaySettings) {
    if (settings && this.settings) {
      for (const key of Object.keys(settings)) {
        (this.settings as any)[key] = (settings as any)[key];
      }
    }

    await this.connection?.send('SendSettings', { ...this.settings });
  }
}
