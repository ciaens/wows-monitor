/**
 * Ported from @stewie/framework 17.0.20 (removed in 22; the newer generator emits these per project).
 * Enum -> translation key helpers used by generated pipes and select lists.
 */
export interface EnumSelectItem<T> {
  value: T;
  label: string;
}

interface EnumTypeInformation {
  type: any;
  name: string;
  nameLower: string;
  selectItems: EnumSelectItem<any>[];
  valueSelectItems: EnumSelectItem<any>[];
}

const enumTypeStorage = new WeakMap<any, EnumTypeInformation>();
export const enumNameStorage = new WeakMap<any, string>();

function ensureEndsWith(str: string, endsWith = '.') {
  if (!str || str.length === 0)
    return '';
  if (!str.endsWith(endsWith))
    str = str + endsWith;
  return str;
}

function getEnumTypeInformation(enumFunc: () => any, prefix = 'enums.', omitName = false): EnumTypeInformation {
  const enumType = enumFunc();
  const enumTypeName = enumNameStorage.get(enumType)!;
  let enumTypeNameLower = enumTypeName.charAt(0).toLowerCase() + enumTypeName.slice(1);
  if (omitName)
    enumTypeNameLower = '';

  const keys = Object.keys(enumType).filter(item => isNaN(Number(item)));
  const selectItems = keys.map(item => ({
    value: enumType[item],
    label: ensureEndsWith(prefix) + ensureEndsWith(enumTypeNameLower) + item
  }));
  const valueSelectItems = keys.map(item => ({
    value: enumType[item],
    label: ensureEndsWith(prefix) + ensureEndsWith(enumTypeNameLower) + enumType[item]
  }));
  return { type: enumType, name: enumTypeName, nameLower: enumTypeNameLower, selectItems, valueSelectItems };
}

function getCachedEnumTypeInformation(enumFunc: () => any, prefix = 'enums', omitName = false): EnumTypeInformation {
  const enumType = enumFunc();
  const cached = enumTypeStorage.get(enumType);
  if (cached)
    return cached;
  const info = getEnumTypeInformation(enumFunc, prefix, omitName);
  enumTypeStorage.set(enumType, info);
  return info;
}

export function getEnumSelectItems<T = any>(enumFunc: () => any, prefix = 'enums', omitName = false): EnumSelectItem<T>[] {
  return getCachedEnumTypeInformation(enumFunc, prefix, omitName).selectItems;
}

export function getEnumValueSelectItems<T = any>(enumFunc: () => any, prefix = 'enums', omitName = false): EnumSelectItem<T>[] {
  return getCachedEnumTypeInformation(enumFunc, prefix, omitName).valueSelectItems;
}

export function getEnumLabel(value: any, enumFunc: () => any, prefix = 'enums', omitName = false): string {
  const info = getCachedEnumTypeInformation(enumFunc, prefix, omitName);
  return ensureEndsWith(prefix) + ensureEndsWith(info.nameLower) + info.type[value];
}

export function getEnumValueLabel(value: any, enumFunc: () => any, prefix = 'enums', omitName = false): string {
  const info = getCachedEnumTypeInformation(enumFunc, prefix, omitName);
  return ensureEndsWith(prefix) + ensureEndsWith(info.nameLower) + value;
}
