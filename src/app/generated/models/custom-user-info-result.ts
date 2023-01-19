/* tslint:disable */
/* eslint-disable */
import { PatreonTier, Region } from '../enums';
import { UserInfoResult } from '../models';

export interface CustomUserInfoResult extends UserInfoResult {
  uuid?: string | null;
  region: Region;
  syncSettings: boolean;
  patreonTier?: PatreonTier | null;
}

