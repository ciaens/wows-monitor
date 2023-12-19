import { ApplicationRef, inject, NgZone } from '@angular/core';
import { HubConnection, HubConnectionState } from '@microsoft/signalr';
import { isBrowser } from '@stewie/framework';
import { Subject, BehaviorSubject, firstValueFrom, timeout } from 'rxjs';
import { shareReplay, first } from 'rxjs/operators';
import { GatewayStatus } from '../enums';
import { AppConfig, GatewaySettings, LivefeedAppModel, MatchAppModel } from '../models';

export abstract class GatewayBaseService {
  
  protected isBrowser = isBrowser();
  private ngZone = inject(NgZone);
  private appRef = inject(ApplicationRef);
  private isStable$ = this.appRef.isStable.pipe(first(s => s), shareReplay(1));

  private connectedSubject = new BehaviorSubject(!this.isBrowser);

  private updateStatusSubject = new Subject<{ status: GatewayStatus } | null>();
  private updateMatchSubject = new Subject<{ info: MatchAppModel } | null>();
  private requestInfoSubject = new Subject<void | null>();
  private clientConnectedSubject = new Subject<void | null>();
  private clientDisconnectedSubject = new Subject<void | null>();
  private sendErrorSubject = new Subject<{ error: string } | null>();
  private hostConnectedSubject = new Subject<void | null>();
  private hostDisconnectedSubject = new Subject<void | null>();
  private livefeedUpdateSubject = new Subject<{ items: LivefeedAppModel[] } | null>();
  private overallClientCountSubject = new Subject<{ count: number } | null>();
  private matchCountSubject = new Subject<{ count: number } | null>();
  private receiveConfigSubject = new Subject<{ appConfig: AppConfig } | null>();

  connected$ = this.connectedSubject.pipe(shareReplay(1));

  updateStatus$ = this.updateStatusSubject.pipe(shareReplay(1));
  updateMatch$ = this.updateMatchSubject.pipe(shareReplay(1));
  requestInfo$ = this.requestInfoSubject.pipe(shareReplay(1));
  clientConnected$ = this.clientConnectedSubject.pipe(shareReplay(1));
  clientDisconnected$ = this.clientDisconnectedSubject.pipe(shareReplay(1));
  sendError$ = this.sendErrorSubject.pipe(shareReplay(1));
  hostConnected$ = this.hostConnectedSubject.pipe(shareReplay(1));
  hostDisconnected$ = this.hostDisconnectedSubject.pipe(shareReplay(1));
  livefeedUpdate$ = this.livefeedUpdateSubject.pipe(shareReplay(1));
  overallClientCount$ = this.overallClientCountSubject.pipe(shareReplay(1));
  matchCount$ = this.matchCountSubject.pipe(shareReplay(1));
  receiveConfig$ = this.receiveConfigSubject.pipe(shareReplay(1));

  protected connection?: HubConnection | null;
  protected abstract getConnection(): HubConnection | null;

  protected constructor() {
    if(!this.isBrowser)
      return;
    
    this.isStable$.subscribe(() => {
      this.connection = this.getConnection();

      this.ngZone.run(() => {
        this.connection?.on('UpdateStatus', (status: GatewayStatus) => this.updateStatusSubject.next({ status }));
        this.connection?.on('UpdateMatch', (info: MatchAppModel) => this.updateMatchSubject.next({ info }));
        this.connection?.on('RequestInfo', () => this.requestInfoSubject.next());
        this.connection?.on('ClientConnected', () => this.clientConnectedSubject.next());
        this.connection?.on('ClientDisconnected', () => this.clientDisconnectedSubject.next());
        this.connection?.on('SendError', (error: string) => this.sendErrorSubject.next({ error }));
        this.connection?.on('HostConnected', () => this.hostConnectedSubject.next());
        this.connection?.on('HostDisconnected', () => this.hostDisconnectedSubject.next());
        this.connection?.on('LivefeedUpdate', (items: LivefeedAppModel[]) => this.livefeedUpdateSubject.next({ items }));
        this.connection?.on('OverallClientCount', (count: number) => this.overallClientCountSubject.next({ count }));
        this.connection?.on('MatchCount', (count: number) => this.matchCountSubject.next({ count }));
        this.connection?.on('ReceiveConfig', (appConfig: AppConfig) => this.receiveConfigSubject.next({ appConfig }));
      });
    })
  }

  async sendSettings(settings: GatewaySettings) {
    await firstValueFrom(this.isStable$);
    this.connectedSubject.pipe(first(s => s), timeout(2000))
      .subscribe(() => this.connection?.send('SendSettings', settings));
  }

  async sendConfig(config: AppConfig) {
    await firstValueFrom(this.isStable$);
    this.connectedSubject.pipe(first(s => s), timeout(2000))
      .subscribe(() => this.connection?.send('SendConfig', config));
  }

  async sendInfoToClients(info: MatchAppModel) {
    await firstValueFrom(this.isStable$);
    this.connectedSubject.pipe(first(s => s), timeout(2000))
      .subscribe(() => this.connection?.send('SendInfoToClients', info));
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
      } catch (e) {
        console.error('Couldn\'t connect to the gateway', e);
        this.connectedSubject.next(false);
      }
    } else {
      console.error('Gateway connection is not initialized');
      this.connectedSubject.next(false);
    }
  }

  async disconnect(): Promise<any> {
    return new Promise((resolve) => {
      if (this.connection) {
        try {
          this.connection.stop()
            .then(() => {
              resolve(true);
              this.connectedSubject.next(false);
            })
            .catch(() => {
              console.error('Couldn\'t disconnect from the gateway');
              resolve(false);
            });
        } catch (e) {

        }
      } else {
        console.error('Gateway connection is not initialized');
        resolve(false);
      }
    });
  }

}
