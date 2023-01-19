/* tslint:disable */
/* eslint-disable */
import { MatchGroup, Region } from '../enums';
import { ArenaInfoVehicle } from '../models';

export interface Arenainfo {
  mapId: number;
  matchGroup: MatchGroup;
  useMatchGroup?: MatchGroup | null;
  playerId: number;
  vehicles: ArenaInfoVehicle[];
  dateTime: string;
  token: string;
  region: Region;
}

