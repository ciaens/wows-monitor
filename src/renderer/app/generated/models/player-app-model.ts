/* tslint:disable */
/* eslint-disable */
import { Region, Relation } from '../enums';
import { PlayerAccountAppModel, ShipAppModel, StatsAppModel } from '../models';

export interface PlayerAppModel {
  accountId: number;
  bot: boolean;
  hidden: boolean;
  karma?: number | null;
  wowsKarma?: number | null;
  relation: Relation;
  name: string;
  region: Region;
  clanId?: number | null;
  clanTag: string;
  clanColor: string;
  overallStats: StatsAppModel;
  shipStats: StatsAppModel;
  soloOverallStats: StatsAppModel;
  soloShipStats: StatsAppModel;
  shipInfo: ShipAppModel;
  account?: PlayerAccountAppModel | null;
}

