/* tslint:disable */
/* eslint-disable */
import { ClanWarsConfig, ConfigtoolConfig, LivefeedConfig, MonitorConfig } from '../models';

export interface AppConfig {
  monitorConfig?: MonitorConfig | null;
  analyticsInfoSeen?: boolean | null;
  signalRToken?: string | null;
  selectedDirectory?: string | null;
  mainClient?: string | null;
  seenChangelogs: number[];
  uuid?: string | null;
  configtoolConfig?: ConfigtoolConfig | null;
  livefeedConfig?: LivefeedConfig | null;
  clanWarsConfig?: ClanWarsConfig | null;
  forcePVP?: boolean | null;
  lastSave?: string | null;
}

