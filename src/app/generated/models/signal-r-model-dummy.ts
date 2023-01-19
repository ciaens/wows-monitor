/* tslint:disable */
/* eslint-disable */
import { GatewayStatus } from '../enums';
import { GatewaySettings, LivefeedAppModel } from '../models';

export interface SignalRModelDummy {
  livefeed: LivefeedAppModel;
  gatewayStatus: GatewayStatus;
  settings: GatewaySettings;
}

