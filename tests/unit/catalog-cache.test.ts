import { QueryClient } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";
import { MAX_CACHE_MS, persistCatalogCache, restoreCatalogCache } from "@/lib/catalogCache";

const product = { id: "n-neon", routeId: "n-neon", name: "Neon", image: "",
  price: "2 €", priceCents: 200, description: "", stock: 1 };

describe("catalog cache", () => {
  it("restores only valid, unexpired sheet data with its original timestamp", () => {
    const client = new QueryClient();
    const stop = persistCatalogCache(client, localStorage);
    const now = Date.now();
    client.setQueryData(["sheet-inventory", "peixes"], [product], { updatedAt: now - 1000 });
    client.setQueryData(["private"], "ignored");
    stop();
    const restored = new QueryClient();
    restoreCatalogCache(restored, localStorage, now);
    expect(restored.getQueryData(["sheet-inventory", "peixes"])).toEqual([product]);
    expect(restored.getQueryState(["sheet-inventory", "peixes"])?.dataUpdatedAt).toBe(now - 1000);
    expect(restored.getQueryData(["private"])).toBeUndefined();
    const expired = new QueryClient();
    restoreCatalogCache(expired, localStorage, now + MAX_CACHE_MS);
    expect(expired.getQueryData(["sheet-inventory", "peixes"])).toBeUndefined();
  });

  it("ignores malformed storage and future timestamps", () => {
    localStorage.setItem("aquabila-catalog-cache-v1", JSON.stringify([
      { key: ["sheet-inventory", "peixes"], data: [product], updatedAt: 200 },
      { key: ["sheet-inventory", "other"], data: [{}], updatedAt: 50 },
    ]));
    const client = new QueryClient();
    restoreCatalogCache(client, localStorage, 100);
    expect(client.getQueryCache().getAll()).toHaveLength(0);
  });
});
