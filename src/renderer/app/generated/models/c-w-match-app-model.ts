/* tslint:disable */
/* eslint-disable */
import { Region } from '../enums';
import { CWClanAppModel, CWHistoryEntryAppModel } from '../models';

export interface CWMatchAppModel {
  id: number;
  estimated: boolean;
  realm: Region;
  primeTimeRegion: Region;
  seasonId: number;
  winner: CWClanAppModel;
  looser: CWClanAppModel;
  looserId?: number | null;
  winnerId?: number | null;
  winnerEntry: CWHistoryEntryAppModel;
  looserEntry: CWHistoryEntryAppModel;
  date: string;
}

