/* tslint:disable */
/* eslint-disable */
import { ClanLeague, RatingTeam, Region } from '../enums';
import { BaseListRequest } from '../models';

export interface HistoryListRequest extends BaseListRequest<any> {
  clanId?: string | null;
  clanIdLong?: number | null;
  team?: RatingTeam | null;
  clanIds?: number[] | null;
  filterClanIds: boolean;
  regions?: Region[] | null;
  leagues?: ClanLeague[] | null;
  divisions?: number[] | null;
  season?: number | null;
}

export namespace HistoryListRequest {
  export function create(merge?: Partial<HistoryListRequest>): HistoryListRequest {
    const obj: HistoryListRequest = {
      clanId: null,
      clanIdLong: null,
      team: null,
      clanIds: null,
      filterClanIds: false,
      regions: null,
      leagues: null,
      divisions: null,
      season: null,
      page: 1,
      pageSize: 10,
      sortColumn: null,
      sortDirection: 0,
    };

    return merge ? { ...obj, ...merge } : obj;
  }
}
