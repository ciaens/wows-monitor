import { FetchingStatus, MatchGroup, Region } from '../enums';
export function storeEnumName<T extends string, TEnumValue extends number>(store: WeakMap<any, string>, enumFunc: () => { [key in T]: TEnumValue }, enumName: string) {
  const enumType = enumFunc();
  store.set(enumType, enumName);
}

export function initEnumNames(store: WeakMap<any, string>) {
  storeEnumName(store, () => Region, 'Region');
  storeEnumName(store, () => FetchingStatus, 'FetchingStatus');
  storeEnumName(store, () => MatchGroup, 'MatchGroup');
}
