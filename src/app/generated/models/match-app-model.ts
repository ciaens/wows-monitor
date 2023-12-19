/* tslint:disable */
/* eslint-disable */
import { MatchGroup, Region } from '../enums';
import { ClanInfoAppModel, MapAppModel, PlayerAppModel, TeamAverageAppModel } from '../models';

export interface MatchAppModel {
  id: number;
  refreshed: boolean;
  history: boolean;
  mapId: number;
  map: MapAppModel;
  matchGroup: MatchGroup;
  date: string;
  region: Region;
  rankedSeason?: number | null;
  rankedSeasonName?: string | null;
  clanSeasonId?: number | null;
  clanSeasonName?: string | null;
  friendlyClan: ClanInfoAppModel;
  enemyClan: ClanInfoAppModel;
  friendlyTeam: TeamAverageAppModel;
  enemyTeam: TeamAverageAppModel;
  friendlyTeamSolo: TeamAverageAppModel;
  enemyTeamSolo: TeamAverageAppModel;
  friendly: PlayerAppModel[];
  enemy: PlayerAppModel[];
}

