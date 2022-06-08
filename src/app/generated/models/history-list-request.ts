/* tslint:disable */
/* eslint-disable */
import { BaseListRequestOfClanMatch } from './base-list-request-of-clan-match';
import { ClanLeague } from './clan-league';
import { RatingTeam } from './rating-team';
import { Region } from './region';
export type HistoryListRequest = BaseListRequestOfClanMatch & {
'clanId'?: string | null;
'clanIdLong'?: number | null;
'team'?: RatingTeam | null;
'clanIds'?: Array<number> | null;
'filterClanIds'?: boolean;
'regions'?: Array<Region> | null;
'leagues'?: Array<ClanLeague> | null;
'divisions'?: Array<number> | null;
'season'?: number | null;
};
