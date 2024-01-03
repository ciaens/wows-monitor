/* tslint:disable */
/* eslint-disable */
import { Region } from '../enums';
import { ClanRatingAppModel } from '../models';

export interface ClanInfoAppModel {
  id: number;
  tag: string;
  name: string;
  color: string;
  rank: number;
  region: Region;
  alphaRating?: ClanRatingAppModel | null;
  bravoRating?: ClanRatingAppModel | null;
  leadingRating?: ClanRatingAppModel | null;
}

