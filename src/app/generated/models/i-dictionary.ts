/* tslint:disable */
/* eslint-disable */
import { ICollection } from '../models';

export interface IDictionary<TKey, TValue> {
  item: TValue;
  keys: ICollection<TKey>;
  values: ICollection<TValue>;
}

