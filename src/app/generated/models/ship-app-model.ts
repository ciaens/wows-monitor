/* tslint:disable */
/* eslint-disable */
import { ShipTier, ShipType } from '../enums';

export interface ShipAppModel {
  id: number;
  tier: ShipTier;
  type: ShipType;
  testship: boolean;
  name: string;
}

