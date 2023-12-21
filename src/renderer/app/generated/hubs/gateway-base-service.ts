import { ApplicationRef, inject, NgZone } from '@angular/core';
import { HubConnection, HubConnectionState } from '@microsoft/signalr';
import { isBrowser } from '@stewie/framework';
import { BehaviorSubject, firstValueFrom, Subject, timeout } from 'rxjs';
import { first, shareReplay } from 'rxjs/operators';
import { GatewayStatus } from '../enums';
import { AppConfig, GatewaySettings, LivefeedAppModel, MatchAppModel } from '../models';

export abstract class GatewayBaseService {

  protected isBrowser = isBrowser();
  private ngZone = inject(NgZone);
  private appRef = inject(ApplicationRef);
  private isStable$ = this.appRef.isStable.pipe(first(s => s), shareReplay(1));

  private connectedSubject = new BehaviorSubject(!this.isBrowser);

  protected readonly updateStatusSubject = new Subject<{ status: GatewayStatus } >();
  private readonly updateMatchSubject = new BehaviorSubject<{ info: MatchAppModel } | null>(null);
  private readonly requestInfoSubject = new Subject<void | null>();
  private readonly clientConnectedSubject = new Subject<void | null>();
  private readonly clientDisconnectedSubject = new Subject<void | null>();
  private readonly sendErrorSubject = new Subject<{ error: string } >();
  private readonly hostConnectedSubject = new Subject<void | null>();
  private readonly hostDisconnectedSubject = new Subject<void | null>();
  private readonly livefeedUpdateSubject = new Subject<{ items: LivefeedAppModel[] } >();
  private readonly overallClientCountSubject = new Subject<{ count: number } >();
  private readonly matchCountSubject = new Subject<{ count: number } >();
  private readonly receiveConfigSubject = new Subject<{ appConfig: AppConfig } >();

  readonly connected$ = this.connectedSubject.pipe(shareReplay(1));

  readonly updateStatus$ = this.updateStatusSubject.pipe(shareReplay(1));
  readonly updateMatch$ = this.updateMatchSubject.pipe(shareReplay(1));
  readonly requestInfo$ = this.requestInfoSubject.pipe(shareReplay(1));
  readonly clientConnected$ = this.clientConnectedSubject.pipe(shareReplay(1));
  readonly clientDisconnected$ = this.clientDisconnectedSubject.pipe(shareReplay(1));
  readonly sendError$ = this.sendErrorSubject.pipe(shareReplay(1));
  readonly hostConnected$ = this.hostConnectedSubject.pipe(shareReplay(1));
  readonly hostDisconnected$ = this.hostDisconnectedSubject.pipe(shareReplay(1));
  readonly livefeedUpdate$ = this.livefeedUpdateSubject.pipe(shareReplay(1));
  readonly overallClientCount$ = this.overallClientCountSubject.pipe(shareReplay(1));
  readonly matchCount$ = this.matchCountSubject.pipe(shareReplay(1));
  readonly receiveConfig$ = this.receiveConfigSubject.pipe(shareReplay(1));

  protected connection?: HubConnection | null;
  protected abstract getConnection(): Promise<HubConnection | null>;

  protected constructor(private checkTimeout = 2000) {
    if(!this.isBrowser)
      return;

    this.isStable$.subscribe(async () => {
      this.connection = await this.getConnection();

      this.ngZone.run(() => {
        if (!this.connection)
          return;

        this.connection.on('UpdateStatus', (status: GatewayStatus) => this.updateStatusSubject.next({ status }));
        this.connection.on('UpdateMatch', (info: MatchAppModel) => this.updateMatchSubject.next({ info }));
        this.connection.on('RequestInfo', () => this.requestInfoSubject.next());
        this.connection.on('ClientConnected', () => this.clientConnectedSubject.next());
        this.connection.on('ClientDisconnected', () => this.clientDisconnectedSubject.next());
        this.connection.on('SendError', (error: string) => this.sendErrorSubject.next({ error }));
        this.connection.on('HostConnected', () => this.hostConnectedSubject.next());
        this.connection.on('HostDisconnected', () => this.hostDisconnectedSubject.next());
        this.connection.on('LivefeedUpdate', (items: LivefeedAppModel[]) => this.livefeedUpdateSubject.next({ items }));
        this.connection.on('OverallClientCount', (count: number) => this.overallClientCountSubject.next({ count }));
        this.connection.on('MatchCount', (count: number) => this.matchCountSubject.next({ count }));
        this.connection.on('ReceiveConfig', (appConfig: AppConfig) => this.receiveConfigSubject.next({ appConfig }));
        this.connection.onreconnecting((error?: (Error | undefined)) => this.onReconnecting(error));
        this.connection.onreconnected((connectionId?: (string | undefined)) => this.onReconnected(connectionId));
        this.connection.onclose((error?: (Error | undefined)) => this.onClose(error));
      });
    })
  }

  protected onConnected() {}
  protected onReconnecting(error?: (Error | undefined)) { }
  protected onReconnected(connectionId?: (string | undefined)) { }
  protected onClose(error?: (Error | undefined)) { }
  protected logError(msg: string, error?: any) {
    console.error(msg, error);
  }

  private async ensureConnectedAndStable() {
    await firstValueFrom(this.isStable$);
    await firstValueFrom(this.connectedSubject.pipe(first(s => s), timeout(this.checkTimeout)));
  }

  async sendSettings(settings: GatewaySettings) {
    await this.ensureConnectedAndStable();
    await this.connection?.send('SendSettings', settings);
  }

  async sendConfig(config: AppConfig) {
    await this.ensureConnectedAndStable();
    await this.connection?.send('SendConfig', config);
  }

  async sendInfoToClients(info: MatchAppModel) {
    await this.ensureConnectedAndStable();
    await this.connection?.send('SendInfoToClients', info);
  }

  async connect(): Promise<any> {
    await firstValueFrom(this.isStable$);
    if (this.connection) {
      try {
        if (this.connection.state !== HubConnectionState.Disconnected) {
          await this.connection.stop();
        }
        await this.connection.start();
        this.connectedSubject.next(true);
        this.onConnected();
      } catch (e) {
        this.logError('Couldn\'t connect to the gateway', e);
        this.connectedSubject.next(false);
      }
    } else {
      this.logError('Gateway connection is not initialized');
      this.connectedSubject.next(false);
    }
  }

  async disconnect(): Promise<boolean> {
    if(this.connection){
      try{
        await this.connection.stop();
        this.connectedSubject.next(false);
        return true;
      } catch (error) {
        this.logError('Couldn\'t disconnect from the gateway');
        return false;
      }
    } else {
      this.logError('Gateway connection is not initialized');
      return false;
    }
  }
}
