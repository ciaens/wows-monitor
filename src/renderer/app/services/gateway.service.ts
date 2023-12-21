import { Injectable } from '@angular/core';
import { GatewayBaseService } from '@generated/hubs/gateway-base-service';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';

@Injectable()
export class GatewayService extends GatewayBaseService {
    protected override getConnection(): HubConnection | null {
        return new HubConnectionBuilder()
          .withUrl('/')
          .build();
    }

    constructor() {
      super();
    }
}

// @Injectable()
// export class GatewayService {
//
//   private connection?: HubConnection;
//   private _settings?: GatewaySettings;
//   private _gatewayStatus$ = new BehaviorSubject<SignalrStatus>(SignalrStatus.None);
//   private _status$ = new BehaviorSubject<Status>(Status.Idle);
//   private _info$ = new BehaviorSubject<MatchAppModel | null>(null);
//   private _clients$ = new BehaviorSubject<number | null>(null);
//   private _matches$ = new BehaviorSubject<number | null>(null);
//   private _error$ = new Subject<string>();
//   private _livefeedUpdate$ = new BehaviorSubject<LivefeedAppModel[]>([]);
//
//   private messaging = inject(MESSAGING);
//
//   get clients$(): Observable<number | null> {
//     return this._clients$.asObservable();
//   }
//
//   get matches$(): Observable<number | null> {
//     return this._matches$.asObservable();
//   }
//
//   get gatewayStatus$(): Observable<SignalrStatus | number> {
//     return this._gatewayStatus$.asObservable();
//   }
//
//   get status$(): Observable<Status> {
//     return this._status$.pipe(distinctUntilChanged(), share());
//   }
//
//   get info$(): Observable<MatchAppModel | null> {
//     return this._info$.asObservable();
//   }
//
//   get error$(): Observable<string> {
//     return this._error$.asObservable();
//   }
//
//   get livefeedUpdate$(): Observable<LivefeedAppModel[]> {
//     return this._livefeedUpdate$.asObservable();
//   }
//
//   private ownClientCount = 0;
//
//   constructor(
//     private settingsService: SettingsService,
//     @Inject(LoggerServiceToken) private loggerService: LoggerService,
//     @Inject(AUTH_SERVICE) private authService: JwtAuthService,
//     private apiService: ApiService,
//     private gatewayTokenService: GatewayTokenService,
//     private ngZone: NgZone
//   ) {
//   }
//
//   async init() {
//
//     // Url Param Testing
//     const url = environment.apiUrl + staticValues.hub + '?host=' + (environment.desktop ? 'true' : 'false');
//
//     this._settings = {
//       liveUpdate: this.settingsService.form.livefeedConfig.liveUpdate.value!
//     };
//
//     this.authService.isAuthenticated$.pipe(pairwise()).subscribe(async ([prev, curr]) => {
//       if (prev != true && curr == true) {
//         const { useConfig } = await this.settingsService.loadConfig();
//         this.settingsService.form.setValue(useConfig, { emitEvent: false });
//         this.settingsService.form.uuid.setValue(this.authService.userInfo!.uuid, { emitEvent: false });
//         this.gatewayTokenService.setToken(null!);
//       }
//       if (prev != null && prev != curr) {
//         this.connect();
//       }
//     });
//
//     this.gatewayTokenService.tokenChanged$.pipe(filter(t => t != null)).subscribe(() => {
//       this.connect();
//     });
//
//     const delaySave = () => interval(300).pipe(skipWhile(() => this.connection?.state !== HubConnectionState.Connected), take(1));
//
//     this.settingsService.settingsSaved$.pipe(delayWhen(delaySave)).subscribe(() => {
//       if (this.authService.isAuthenticated && this.authService.userInfo?.syncSettings) {
//         this.connection?.send('SendConfig', this.settingsService.form.value);
//       }
//     });
//
//     const logLevel = environment.production ? LogLevel.Error : LogLevel.Warning;
//
//     this.connection = new HubConnectionBuilder()
//       .withUrl(url, {
//         accessTokenFactory: () => this.authService.token!
//         //TODO: Gateway Token
//         // gatewayTokenFactory: () => this.gatewayTokenService.getToken()
//       })
//       .withAutomaticReconnect([0, 2000, 10000, 30000, 60000, 120000])
//       .configureLogging(logLevel)
//       .build();
//
//     this.ngZone.run(() => {
//       this.connection?.onreconnecting(() => {
//         this._gatewayStatus$.next(SignalrStatus.Reconnecting);
//       });
//
//       this.connection?.onreconnected(() => {
//         if (environment.desktop) {
//           this._gatewayStatus$.next(SignalrStatus.Connected);
//         } else {
//           this._gatewayStatus$.next(this.settingsService.form.signalRToken.value ? SignalrStatus.HostDisconnected : SignalrStatus.NoToken);
//         }
//       });
//
//       this.connection?.on('OverallClientCount', (count) => {
//         this._clients$.next(count);
//       });
//
//       this.connection?.on('MatchCount', (count) => {
//         this._matches$.next(count);
//       });
//
//       this.connection?.on('ReceiveConfig', (config) => {
//         this.settingsService.form.setValue(config, { emitEvent: false, emitModelToViewChange: true });
//         this.settingsService.save(true).subscribe();
//       });
//
//       this.connection?.on('UpdateStatus', (status) => {
//         this._status$.next(status);
//       });
//
//
//       this.connection?.on('UpdateMatch', (info) => {
//         this.messaging.success(messagingKeys.matchUpdated);
//         this._status$.next(Status.Fetched);
//         this._info$.next(info);
//         if (environment.desktop && this.ownClientCount > 0) {
//           this.connection?.invoke('SendInfoToClients', info);
//         }
//       });
//
//       this.connection?.on('RequestInfo', () => {
//         this._info$.pipe(take(1), filter(info => info != null)).subscribe(info => {
//           this.connection?.invoke('SendInfoToClients', info);
//         });
//       });
//
//
//       this.connection?.on('ClientConnected', () => {
//         this.messaging.success(messagingKeys.clientConnected);
//         this.ownClientCount++;
//       });
//
//
//       this.connection?.on('ClientDisconnected', () => {
//         this.messaging.warn(messagingKeys.clientDisconnected);
//         this.ownClientCount--;
//       });
//
//       this.connection?.on('Connected', () => {
//         if (environment.desktop) {
//           this._gatewayStatus$.next(SignalrStatus.Connected);
//         } else {
//           this._gatewayStatus$.next(this.settingsService.form.signalRToken.value ? SignalrStatus.HostDisconnected : SignalrStatus.NoToken);
//         }
//       });
//
//       this.connection?.on('HostConnected', () => {
//         this._gatewayStatus$.next(SignalrStatus.HostConnected);
//         this.messaging.success(messagingKeys.hostConnected);
//       });
//
//       this.connection?.on('HostDisconnected', () => {
//         if (this._gatewayStatus$.value === SignalrStatus.HostConnected) {
//           this.messaging.warn(messagingKeys.hostLost);
//         } else {
//           this.messaging.warn(messagingKeys.noHostPaired);
//         }
//         this._gatewayStatus$.next(SignalrStatus.HostDisconnected);
//       });
//
//       this.connection?.on('SendError', (error) => {
//         this.loggerService.error('Error in api', error);
//         this._error$.next(error);
//         this._status$.next(Status.Idle);
//       });
//
//       this.connection?.on('LivefeedUpdate', (items: LivefeedAppModel[]) => {
//         this._livefeedUpdate$.next(items);
//       });
//
//       this.connection?.onclose(() => {
//         this._gatewayStatus$.next(SignalrStatus.Disconnected);
//       });
//
//     });
//
//     this.error$.subscribe(error => {
//       if (error.startsWith('apiError')) {
//         this.messaging.error(messagingKeys.apiError.error(error));
//       } else {
//         this.messaging.error(messagingKeys.apiError.unknown);
//       }
//     });
//
//     this.gatewayStatus$.pipe(pairwise()).subscribe(([prev, next]) => {
//       if ((prev === SignalrStatus.Reconnecting && next === SignalrStatus.Connected)
//         || (prev === SignalrStatus.Disconnected && next === SignalrStatus.Connected)) {
//         if (this._info$.value == null) {
//           this.apiService.resendState();
//         }
//       }
//     });
//   }
//
//   async connect(): Promise<any> {
//     if (this.connection) {
//       try {
//         if (this.connection.state !== HubConnectionState.Disconnected) {
//           await this.connection.stop();
//         }
//
//         await this.connection.start();
//         await this.sendSettings(this._settings);
//       } catch (e) {
//         this.messaging.error(messagingKeys.noServiceConnection);
//         this.loggerService.error('Couldn\'t connect to the signalr hub');
//       }
//     } else {
//       this.loggerService.error('Connection not initialized');
//     }
//   }
//
//   disconnect() {
//     return new Promise((resolve) => {
//       if (this.connection) {
//         try {
//           this.connection.stop()
//             .then(() => {
//               resolve(true);
//               this._gatewayStatus$.next(SignalrStatus.Disconnected);
//             })
//             .catch(() => {
//               this.loggerService.error('Couldn\'t disconnect from the signalr hub');
//               resolve(false);
//             });
//         } catch (e) {
//
//         }
//       } else {
//         this.loggerService.error('Connection not initialized');
//         resolve(false);
//       }
//     });
//   }
//
//   async sendSettings(settings?: SignalrSettings) {
//     if (settings && this._settings) {
//       for (const key of Object.keys(settings)) {
//         (this._settings as any)[key] = (settings as any)[key];
//       }
//     }
//     await this.connection?.send('SendSettings', { ...this._settings, sendToken: settings != null && settings.token != null });
//   }
//
//   resetInfo() {
//     this._status$.next(Status.Idle);
//     this._info$.next(null);
//   }
// }
