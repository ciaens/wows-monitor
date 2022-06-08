/* tslint:disable */
/* eslint-disable */
import { MatchListAppModel } from './match-list-app-model';
export interface PagedResultOfMatchListAppModel {
  count?: number;
  items?: Array<MatchListAppModel>;
  local?: boolean;
  page?: number;
  pageSize?: number;
  totalCount?: number;
  totalPages?: number;
}

