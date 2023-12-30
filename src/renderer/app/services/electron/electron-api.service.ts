import { inject, Injectable, NgZone } from '@angular/core';
import { ElectronApiService as ElectronApiServiceInterface } from '@services/interfaces/electron-api.interface';
import { Observable, OperatorFunction } from 'rxjs';
import { map, share, shareReplay } from 'rxjs/operators';
import type {
  ElectronApi,
  EventChannels,
  EventParams,
  FunctionChannels,
  FunctionParams,
  FunctionReturnTypes
} from '../../../../preload/preload';

function flatten<T extends any[], X extends T[0]>(): OperatorFunction<T, X> {
  return (source$: Observable<T>) => source$.pipe(map(([input]) => input as X));
}

@Injectable()
export class ElectronApiService implements ElectronApiServiceInterface {

  private static api = (window as any)['electronApi'] as ElectronApi;
  private readonly ngZone = inject(NgZone);

  readonly actions = ElectronApiService.api.actions;

  readonly events = {
    updateNotAvailable: this.createEventObservable('updateNotAvailable'),
    checkingForUpdate: this.createEventObservable('checkingForUpdate'),
    updateAvailable: this.createEventObservable('updateAvailable'),
    updateError: this.createEventObservable('updateError'),
    downloadProgress: this.createEventObservable('downloadProgress'),
    updateDownloaded: this.createEventObservable('updateDownloaded'),
    windowShowed: this.createEventObservable('windowShowed'),
    windowMaximized: this.createEventObservable('windowMaximized'),
    windowUnmaximized: this.createEventObservable('windowUnmaximized'),
    windowMinimized: this.createEventObservable('windowMinimized'),
    windowRestored: this.createEventObservable('windowRestored'),
    windowResized: this.createEventObservable('windowResized'),
    windowMoved: this.createEventObservable('windowMoved'),
    setPosition: this.createEventObservable('setPosition'),
    infoFileUpdated: this.createEventObservable('infoFileUpdated'),
    directoryStatus: this.createEventObservable('directoryStatus', true)
  };

  invoke<TChannel extends FunctionChannels>(channel: TChannel, ...args: FunctionParams<TChannel>): FunctionReturnTypes<TChannel> {
    // @ts-ignore
    return ElectronApiService.api.functions[channel](...args);
  }

  private createEventObservable<TChannel extends EventChannels>(channel: TChannel, replay = false) {
    const obs = new Observable<EventParams<TChannel>>(sub => {

      ElectronApiService.api.events[channel]((...args) => {
        // ElectronApiService.api.actions.log({
        //   level: 'trace',
        //   source: 'ElectronApi',
        //   message: [`Called '${channel}' event`]
        // });
        // @ts-ignore
        this.ngZone.run(() => sub.next(args));
      });
    }).pipe(flatten(), share({ resetOnError: true })) as Observable<EventParams<TChannel>[0]>;

    if (replay)
      return obs.pipe(shareReplay({ refCount: false, bufferSize: 1 })) as Observable<EventParams<TChannel>[0]>;
    return obs;
  }
}
