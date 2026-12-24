import { QueryClient } from "@tanstack/react-query";

export const FRESH_MS = 5 * 60 * 1000;
export const MAX_CACHE_MS = 24 * 60 * 60 * 1000;
const STORAGE_KEY = "aquabila-catalog-cache-v1";

type Entry = { key: string[]; data: unknown; updatedAt: number };

function supportedKey(key: readonly unknown[]): key is string[] {
  return (key.length === 2 && key[0] === "sheet-inventory" && typeof key[1] === "string") ||
    (key.length === 1 && key[0] === "homepage-images");
}

function validData(key: string[], data: unknown): boolean {
  if (key[0] === "sheet-inventory") {
    return Array.isArray(data) && data.every(item => item && typeof item.id === "string" &&
      typeof item.routeId === "string" && typeof item.name === "string" &&
      typeof item.image === "string" && typeof item.price === "string" &&
      typeof item.description === "string" &&
      (item.priceCents === null || (Number.isSafeInteger(item.priceCents) && item.priceCents >= 0)) &&
      (item.stock === null || typeof item.stock === "number"));
  }
  return !!data && typeof data === "object" &&
    ["hero", "fish", "plants", "substrates", "equipment", "conditioners", "food", "about"]
      .every(key => typeof (data as Record<string, unknown>)[key] === "string");
}

export function restoreCatalogCache(client: QueryClient, storage: Storage, now = Date.now()) {
  try {
    const entries: Entry[] = JSON.parse(storage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(entries)) return;
    for (const entry of entries) {
      if (!entry || !Array.isArray(entry.key) || !supportedKey(entry.key) ||
          !Number.isFinite(entry.updatedAt) || entry.updatedAt > now ||
          now - entry.updatedAt >= MAX_CACHE_MS || !validData(entry.key, entry.data)) continue;
      client.setQueryData(entry.key, entry.data, { updatedAt: entry.updatedAt });
    }
  } catch {
    // Storage can be unavailable or contain an older, invalid value.
  }
}

export function persistCatalogCache(client: QueryClient, storage: Storage) {
  return client.getQueryCache().subscribe(event => {
    if (event.type !== "updated" || event.action.type !== "success") return;
    const { queryKey } = event.query;
    if (!supportedKey(queryKey)) return;
    try {
      const now = Date.now();
      const entries = client.getQueryCache().getAll().flatMap(query => {
        const { data, dataUpdatedAt } = query.state;
        return supportedKey(query.queryKey) && now - dataUpdatedAt < MAX_CACHE_MS &&
          validData(query.queryKey, data)
          ? [{ key: query.queryKey, data, updatedAt: dataUpdatedAt }] : [];
      });
      storage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Quota and private browsing failures must not break browsing.
    }
  });
}

export function isSlowConnection() {
  const connection = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  }).connection;
  return !!connection && (!!connection.saveData || /^(slow-2g|2g|3g)$/.test(connection.effectiveType ?? ""));
}
