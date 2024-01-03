import { InjectionToken, Provider, Type } from '@angular/core';
import { Observable } from 'rxjs';

import type {
  ElectronApi,
  EventChannels,
  EventParams,
  FunctionChannels,
  FunctionParams,
  FunctionReturnTypes
} from '../../../../preload/preload';

export const ELECTRON_API = new InjectionToken<ElectronApiService>('ELECTRON_API');

export function provideElectronApi(type: Type<ElectronApiService>): Provider {
  return { provide: ELECTRON_API, useClass: type };
}

export interface ElectronApiService {
  actions: ElectronApi['actions'];
  events: { [key in EventChannels]: Observable<EventParams<key>[0]> };

  invoke<TChannel extends FunctionChannels>(channel: TChannel, ...args: FunctionParams<TChannel>): FunctionReturnTypes<TChannel>;
}
