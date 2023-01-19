/* tslint:disable */
/* eslint-disable */
import { ClanLeague, Region } from '../enums';
import { CWMatchAppModel } from '../models';

export interface LivefeedAppModel {
  winnerClanId?: number | null;
  winnerDivision?: number | null;
  winnerLeague?: ClanLeague | null;
  winnerRegion?: Region | null;
  looserClanId?: number | null;
  looserDivision?: number | null;
  looserLeague?: ClanLeague | null;
  looserRegion?: Region | null;
  clanMatch: CWMatchAppModel;
}

