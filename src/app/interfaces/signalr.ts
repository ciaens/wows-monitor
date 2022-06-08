import { InjectionToken } from '@angular/core';

export const SignalrServiceToken = new InjectionToken('signalr-service');

export enum SignalrStatus {
  Disconnected = 0,
  Connected = 1,
  NoToken = 2,
  HostDisconnected = 3,
  None = 4,
  HostConnected = 5,
  Reconnecting = 6
}

export enum Status {
  Idle = 1,
  Fetching = 2,
  Fetched = 3
}

export interface SignalrSettings {
  token?: string;
  liveUpdate?: boolean;
  sendToken?: boolean;
}
