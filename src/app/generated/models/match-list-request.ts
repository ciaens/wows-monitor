/* tslint:disable */
/* eslint-disable */
import { BaseListRequestOfMatch } from './base-list-request-of-match';
import { MatchGroup } from './match-group';
import { Region } from './region';
export type MatchListRequest = BaseListRequestOfMatch & {
'start'?: string | null;
'end'?: string | null;
'mapIds'?: Array<number> | null;
'matchGroups'?: Array<MatchGroup> | null;
'shipIds'?: Array<number> | null;
'region'?: Region | null;
};
