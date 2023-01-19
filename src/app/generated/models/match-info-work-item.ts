/* tslint:disable */
/* eslint-disable */
import { MatchGroup, Region } from '../enums';
import { WorkItemPlayer } from '../models';

export interface MatchInfoWorkItem {
  matchIdentifier: string;
  requesterAccountName: string;
  token: string;
  userId?: number | null;
  players: WorkItemPlayer[];
  matchGroup: MatchGroup;
  useMatchGroup?: MatchGroup | null;
  mapId: number;
  date: string;
  region: Region;
  refreshMatch: boolean;
}

