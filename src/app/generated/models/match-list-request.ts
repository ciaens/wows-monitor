/* tslint:disable */
/* eslint-disable */
import { MatchGroup, Region } from '../enums';
import { BaseListRequest } from '../models';

export interface MatchListRequest extends BaseListRequest<any> {
  start?: string | null;
  end?: string | null;
  mapIds: number[];
  matchGroups: MatchGroup[];
  shipIds: number[];
  region?: Region | null;
}

export namespace MatchListRequest {
  export function create(merge?: Partial<MatchListRequest>): MatchListRequest {
    const obj: MatchListRequest = {
      start: null,
      end: null,
      mapIds: [],
      matchGroups: [],
      shipIds: [],
      region: null,
      page: 1,
      pageSize: 10,
      sortColumn: null,
      sortDirection: 0,
    };

    return merge ? { ...obj, ...merge } : obj;
  }
}
