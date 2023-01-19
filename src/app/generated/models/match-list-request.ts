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

