/* tslint:disable */
/* eslint-disable */
import { ClanWarsConfig, LivefeedConfig, MonitorConfig } from '../models';

export interface AppConfig {
  monitorConfig?: MonitorConfig | null;
  analyticsInfoSeen?: boolean | null;
  signalRToken?: string | null;
  selectedDirectory?: string | null;
  clients: string[];
  seenChangelogs: number[];
  uuid?: string | null;
  livefeedConfig?: LivefeedConfig | null;
  clanWarsConfig?: ClanWarsConfig | null;
  forcePVP?: boolean | null;
  lastSave?: string | null;
}

