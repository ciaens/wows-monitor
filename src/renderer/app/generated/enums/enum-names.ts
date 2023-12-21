import { MatchGroup, Region } from '../enums';

function storeEnumName<T extends string, TEnumValue extends number>(store: WeakMap<any, string>, enumFunc: () => { [key in T]: TEnumValue }, enumName: string) {
  const enumType = enumFunc();
  store.set(enumType, enumName);
}

export function initEnumNames(store: WeakMap<any, string>) {
  storeEnumName(store, () => Region, 'Region');
  storeEnumName(store, () => MatchGroup, 'MatchGroup');
}
