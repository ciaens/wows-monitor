/* tslint:disable */
/* eslint-disable */
import { MatchGroup, Region } from '../enums';
import { MapAppModel } from '../models';

export interface MatchListAppModel {
  id: number;
  mapId: number;
  map: MapAppModel;
  matchGroup: MatchGroup;
  useMatchGroup?: MatchGroup | null;
  date: string;
  region: Region;
  rankedSeason?: number | null;
  clanSeasonId?: number | null;
  clanSeasonName?: string | null;
  notEligable: boolean;
  shipName?: string | null;
}

