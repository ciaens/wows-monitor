/** Returns the normalized URL if it is http(s), otherwise null. Used before handing URLs to the OS. */
export function toSafeExternalUrl(href: string | null | undefined): string | null {
  if (!href) return null;
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : null;
}

export function sameOrigin(a: string, b: string): boolean {
  try {
    return new URL(a).origin === new URL(b).origin;
  } catch {
    return false;
  }
}

/**
 * True if `url` belongs to the app's own page. For http(s) (dev server) that is same-origin;
 * for file:// (packaged app; `origin` is "null" there) the URL must point at the very same
 * index.html (ignoring query/hash).
 */
export function isAppUrl(url: string, appHtml: string): boolean {
  try {
    const u = new URL(url), a = new URL(appHtml);
    if (a.protocol === 'file:')
      return u.protocol === 'file:' && u.pathname === a.pathname;
    return u.origin === a.origin;
  } catch {
    return false;
  }
}
