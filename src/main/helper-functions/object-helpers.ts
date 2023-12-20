export function mapObjectRecursive(source: any, target: any) {
  if (target == null) {
    target = {};
  }

  if (source == null) {
    return target;
  }

  for (const key of Object.keys(source)) {
    if (source[key] instanceof Object) {
      target[key] = mapObjectRecursive(source[key], target[key]);
    } else {
      target[key] = source[key];
    }
  }

  return target;
}
