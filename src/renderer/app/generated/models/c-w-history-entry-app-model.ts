/* tslint:disable */
/* eslint-disable */
import { ClanLeague, RatingTeam, Region } from '../enums';

export interface CWHistoryEntryAppModel {
  team: RatingTeam;
  publicRating: number;
  divisionRating: number;
  color: string;
  realm: Region;
  division: number;
  league: ClanLeague;
  primeTime?: number | null;
  plannedPrimeTime?: number | null;
  stageType?: number | null;
  stageProgress?: number[] | null;
  stageTarget?: number | null;
  stageTargetLeague?: ClanLeague | null;
  stageTargetDivision?: number | null;
  globalRank: number;
  regionRank: number;
  publicRatingDiff?: number | null;
  divisionRatingDiff?: number | null;
  globalRankDiff?: number | null;
  regionRankDiff?: number | null;
  seasonId: number;
  date: string;
}

