/* tslint:disable */
/* eslint-disable */
import { SortOrder } from '@stewie/framework';

export interface BaseListRequest<TModel> {
  page: number;
  pageSize: number;
  sortColumn?: string | null;
  sortDirection: SortOrder;
}

