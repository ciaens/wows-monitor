/* tslint:disable */
/* eslint-disable */
import { ClanLeague, RatingTeam } from '../enums';

export interface ClanRatingAppModel {
  division: number;
  league: ClanLeague;
  publicRating: number;
  teamNumber: RatingTeam;
  winsCount: number;
  battlesCount: number;
  seasonId: number;
  longestWinningStreak: number;
  currentWinningStreak: number;
  rank: number;
  globalRank: number;
  color: string;
}

