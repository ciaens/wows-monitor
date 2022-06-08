/* tslint:disable */
/* eslint-disable */
import { MatchGroup } from './match-group';
import { Region } from './region';
import { WorkItemPlayer } from './work-item-player';
export interface MatchInfoWorkItem {
  date?: string;
  mapId?: number;
  matchGroup?: MatchGroup;
  matchIdentifier?: null | string;
  players?: null | Array<WorkItemPlayer>;
  refreshMatch?: boolean;
  region?: Region;
  requesterAccountName?: null | string;
  token?: null | string;
  useMatchGroup?: null | MatchGroup;
  userId?: null | number;
}

