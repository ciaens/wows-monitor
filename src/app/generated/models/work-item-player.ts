/* tslint:disable */
/* eslint-disable */
import { Relation } from '../enums';

export interface WorkItemPlayer {
  tempId?: number | null;
  accountName: string;
  accountId?: number | null;
  shipId?: number | null;
  relation: Relation;
}

