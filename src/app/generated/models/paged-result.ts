/* tslint:disable */
/* eslint-disable */
export interface PagedResult<TModel> {
  items: TModel[];
  count: number;
  totalCount: number;
  page: number;
  totalPages: number;
  pageSize: number;
  local: boolean;
}

