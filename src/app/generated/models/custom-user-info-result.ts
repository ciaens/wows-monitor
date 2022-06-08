/* tslint:disable */
/* eslint-disable */
import { PatreonTier } from './patreon-tier';
import { Region } from './region';
import { UserInfoResult } from './user-info-result';
export type CustomUserInfoResult = UserInfoResult & {
'uuid'?: string | null;
'region'?: Region;
'syncSettings'?: boolean;
'patreonTier'?: PatreonTier | null;
};
