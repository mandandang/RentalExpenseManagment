const CACHE_NAMES = [
  'apartments',
  'tenants',
  'bills',
  'shares',
  'bank_accounts',
  'transactions',
  'expenses',
] as const;

export type CacheName = (typeof CACHE_NAMES)[number];

/** Browser cache key for one landlord, so accounts sharing a browser never mix records. */
export function cacheKey(ownerId: string, name: CacheName): string {
  return `rentreconcile_${ownerId}_${name}`;
}

/**
 * Older versions kept one cache for everybody. Hands it to the first landlord who signs in,
 * then removes the shared copy and the old unverified session.
 */
export function claimLegacyCache(ownerId: string): void {
  try {
    for (const name of CACHE_NAMES) {
      const legacyKey = `rentreconcile_${name}`;
      const legacyValue = localStorage.getItem(legacyKey);
      if (legacyValue === null) continue;
      if (localStorage.getItem(cacheKey(ownerId, name)) === null) {
        localStorage.setItem(cacheKey(ownerId, name), legacyValue);
      }
      localStorage.removeItem(legacyKey);
    }
    localStorage.removeItem('rentreconcile_landlord_session');
    localStorage.removeItem('rentreconcile_landlord_uid');
  } catch (e) {
    console.warn('Could not move the older browser cache:', e);
  }
}
