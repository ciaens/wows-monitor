import { inject, Injectable } from '@angular/core';
import { GatewayStatus } from '@generated/enums/gateway-status';
import { GatewayBaseService } from '@generated/hubs/gateway-base-service';
import { AppConfig } from '@generated/models/app-config';
import { GatewaySettings } from '@generated/models/gateway-settings';
import { SignalrStatus } from '@interfaces/signalr';
import { HubConnection, HubConnectionBuilder, HubConnectionState, ILogger, LogLevel } from '@microsoft/signalr';
import { API_URL, AUTH_SERVICE, filterNotNull, MESSAGING } from '@stewie/framework';
import { BehaviorSubject, firstValueFrom, interval, pairwise } from 'rxjs';
import { shareReplay, skipWhile, startWith, take } from 'rxjs/operators';
import { messagingKeys } from '../messaging-keys';
import { IS_DESKTOP } from '../tokens';
import { GatewayTokenService } from './gateway-token.service';
import { JwtAuthService } from './jwt-auth.service';
import { SettingsService } from './settings.service';
import { CustomDefaultHttpClient, CustomWebSocketTransport } from './signalr-custom';


@Injectable()
export class GatewayService extends GatewayBaseService {
  private readonly isDesktop = inject(IS_DESKTOP);
  private readonly apiUrl = inject(API_URL);
  private readonly settingsService = inject(SettingsService);
  private readonly messaging = inject(MESSAGING);
  private readonly gatewayTokenService = inject(GatewayTokenService);
  private readonly authService = inject<JwtAuthService>(AUTH_SERVICE);

  private readonly settings?: GatewaySettings;
  private ownClientCount = 0;

  private gatewayStatusSubject = new BehaviorSubject<SignalrStatus>(SignalrStatus.None);
  readonly gatewayStatus$ = this.gatewayStatusSubject.pipe(shareReplay(1));

  protected override async getConnection(): Promise<HubConnection | null> {
    const url = this.apiUrl + '/hub' + '?host=' + (this.isDesktop ? 'true' : 'false');

    const logger: ILogger = {
      log: (logLevel: LogLevel, message: string) => {
        // TODO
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

    this.receiveConfig$.subscribe(({ appConfig }) => {
      this.settingsService.form.setValue(appConfig, { emitEvent: false, emitModelToViewChange: true });
      this.settingsService.save(true).subscribe();
    });

    this.requestInfo$.subscribe(async () => {
      const infoResult = await firstValueFrom(this.updateMatch$);
      if (infoResult === null || infoResult?.info === null)
        return;

      await this.sendInfoToClients(infoResult!.info);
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
      this.gatewayStatusSubject.next(SignalrStatus.HostConnected);
      this.messaging.success(messagingKeys.hostConnected);
    });

    this.hostDisconnected$.subscribe(() => {
      if (this.gatewayStatusSubject.value === SignalrStatus.HostConnected) {
        this.messaging.warn(messagingKeys.hostLost);
      } else {
        this.messaging.warn(messagingKeys.noHostPaired);
      }
      this.gatewayStatusSubject.next(SignalrStatus.HostDisconnected);
    });

    this.sendError$.subscribe(({ error }) => {
      // TODO
      // this.loggerService.error('Error in api', error);
      this.updateStatusSubject.next({ status: GatewayStatus.Idle });
      if (error.startsWith('apiError')) {
        this.messaging.error(messagingKeys.apiError.error(error));
      } else {
        this.messaging.error(messagingKeys.apiError.unknown);
      }
    });

    this.updateMatch$.pipe(filterNotNull()).subscribe(({ info }) => {
      this.messaging.success(messagingKeys.matchUpdated);
      this.updateStatusSubject.next({ status: GatewayStatus.Fetched });
      if (this.isDesktop && this.ownClientCount > 0) {
        this.sendInfoToClients(info);
      }
    });

    this.gatewayStatus$.pipe(pairwise()).subscribe(async ([prev, next]) => {
      if ((prev === SignalrStatus.Reconnecting && next === SignalrStatus.Connected)
        || (prev === SignalrStatus.Disconnected && next === SignalrStatus.Connected)) {

        const infoResult = await firstValueFrom(this.updateMatch$);

        if (infoResult?.info === null) {
          // TODO
          // this.apiService.resendState();
        }
      }
    });
  }

  protected override onConnected() {
    if (this.isDesktop) {
      this.gatewayStatusSubject.next(SignalrStatus.Connected);
    } else {
      this.gatewayStatusSubject.next(this.settingsService.form.signalRToken.value ? SignalrStatus.HostDisconnected : SignalrStatus.NoToken);
    }

    this.sendCurrentSettings(this.settings);
  }

  protected override onReconnected(connectionId?: string | undefined) {
    if (this.isDesktop) {
      this.gatewayStatusSubject.next(SignalrStatus.Connected);
    } else {
      this.gatewayStatusSubject.next(this.settingsService.form.signalRToken.value ? SignalrStatus.HostDisconnected : SignalrStatus.NoToken);
    }
  }

  protected override onReconnecting(error?: Error | undefined) {
    this.gatewayStatusSubject.next(SignalrStatus.Reconnecting);
  }

  protected override onClose(error?: Error | undefined) {
    this.gatewayStatusSubject.next(SignalrStatus.Disconnected);
  }

  protected override logError(msg: string, error?: any) {
    // TODO: logger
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
