import { Injectable, NgZone } from '@angular/core';
import { Observable, OperatorFunction } from 'rxjs';
import { map } from 'rxjs/operators';
import type { ElectronApi, FunctionChannels, FunctionParams } from '../../../../preload/preload';

function flatten<T extends any[], X extends T[0]>(): OperatorFunction<T, X> {
  return (source$: Observable<T>) => source$.pipe(map(([input]) => input as X));
}

@Injectable()
export class ElectronApiService {

  private static api = (window as any)['electronApi'] as ElectronApi;

  // actions = ElectronApiService.api.actions;

  // events = {
  // };

  constructor(private zone: NgZone) {
  }

  invoke<TChannel extends FunctionChannels>(channel: TChannel, ...args: FunctionParams<TChannel>) {
    // @ts-ignore
    return ElectronApiService.api.functions[channel](...args);
  }

  // private createEventObservable(channel: EventChannels) {
  //   return new Observable<EventParams<typeof channel>>(sub => {
  //     ElectronApiService.api.events[channel]((...args) => sub.next(args));
  //   }).pipe(flatten(), share({ resetOnError: true }));
  // }
}
