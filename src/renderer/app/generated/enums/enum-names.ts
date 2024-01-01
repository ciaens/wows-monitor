import { ClanLeague, FetchingStatus, MatchGroup, RatingTeam, Region } from '../enums';

export function storeEnumName<T extends string, TEnumValue extends number>(store: WeakMap<any, string>, enumFunc: () => { [key in T]: TEnumValue }, enumName: string) {
  const enumType = enumFunc();
  store.set(enumType, enumName);
}

export function initEnumNames(store: WeakMap<any, string>) {
  storeEnumName(store, () => Region, 'Region');
  storeEnumName(store, () => FetchingStatus, 'FetchingStatus');
  storeEnumName(store, () => ClanLeague, 'ClanLeague');
  storeEnumName(store, () => RatingTeam, 'RatingTeam');
  storeEnumName(store, () => MatchGroup, 'MatchGroup');
}
