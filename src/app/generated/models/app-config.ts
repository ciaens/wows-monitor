/* tslint:disable */
/* eslint-disable */
import { ClanWarsConfig, ConfigtoolConfig, LivefeedConfig, MonitorConfig } from '../models';

export interface AppConfig {
  monitorConfig: MonitorConfig;
  analyticsInfoSeen?: boolean | null;
  signalRToken: string;
  selectedDirectory: string;
  mainClient: string;
  seenChangelogs: number[];
  uuid: string;
  configtoolConfig: ConfigtoolConfig;
  livefeedConfig: LivefeedConfig;
  clanWarsConfig: ClanWarsConfig;
  forcePVP?: boolean | null;
  lastSave?: string | null;
}

