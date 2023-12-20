export function isDesktopEnvironment() {
  return (window as any)['electronApi'] !== undefined;
}
