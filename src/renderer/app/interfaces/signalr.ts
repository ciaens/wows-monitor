export enum SignalrStatus {
  Disconnected = 0,
  Connected = 1,
  NoToken = 2,
  HostDisconnected = 3,
  None = 4,
  HostConnected = 5,
  Reconnecting = 6
}

export interface SignalrSettings {
  token?: string;
  liveUpdate?: boolean;
  sendToken?: boolean;
}
