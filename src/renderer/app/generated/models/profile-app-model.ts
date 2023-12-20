/* tslint:disable */
/* eslint-disable */
import { PatreonTier } from '../enums';
import { ProfileDevice, ProfileWgAccountAppModel } from '../models';

export interface ProfileAppModel {
  name: string;
  syncSettings?: boolean | null;
  patreonConnected: boolean;
  patreonName: string;
  patreonTier?: PatreonTier | null;
  requiresPatreonRefresh: boolean;
  wargamingAccounts: ProfileWgAccountAppModel[];
  devices: ProfileDevice[];
}

