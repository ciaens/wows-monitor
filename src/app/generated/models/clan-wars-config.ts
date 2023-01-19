/* tslint:disable */
/* eslint-disable */
import { ClanLeague, Region } from '../enums';

export interface ClanWarsConfig {
  favClanIds: number[];
  onlyShowFavs?: boolean | null;
  leagues: ClanLeague[];
  divisions: number[];
  regions: Region[];
  season?: number | null;
}

