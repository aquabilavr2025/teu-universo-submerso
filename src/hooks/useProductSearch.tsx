import { useQuery, useQueryClient, type QueryClient } from "@tanstack/react-query";
import { CATALOG_CATEGORIES as CATEGORIES } from "@/lib/categories";
import { type ProductItem } from "@/lib/spreadsheet";
import { sheetOptions } from "@/lib/sheetInventory";
import { FRESH_MS, MAX_CACHE_MS } from "@/lib/catalogCache";

export interface SearchableProduct extends ProductItem {
  category: string;
  categoryPath: string;
  sheet: string;
}

export async function fetchCatalog(client: QueryClient) {
  const results = await Promise.all(CATEGORIES.map(async category => {
    try {
      const items = await client.fetchQuery(sheetOptions(category.sheet));
      return items.filter(item => item.routeId && item.name.length >= 2 &&
        /[\p{L}\p{N}]/u.test(item.name) && !/^[\d\s€$.,;"']+$/.test(item.name))
        .map(item => ({ ...item, category: category.label, categoryPath: category.path, sheet: category.sheet }));
    } catch {
      const cached = client.getQueryState<ProductItem[]>(["sheet-inventory", category.sheet]);
      const items = cached && Date.now() - cached.dataUpdatedAt < MAX_CACHE_MS ? cached.data : undefined;
      return { failed: true, products: items?.filter(item => item.routeId && item.name.length >= 2 &&
        /[\p{L}\p{N}]/u.test(item.name) && !/^[\d\s€$.,;"']+$/.test(item.name))
        .map(item => ({ ...item, category: category.label, categoryPath: category.path, sheet: category.sheet })) ?? [] };
    }
  }));
  const failedCategories = CATEGORIES.filter((_, index) => !Array.isArray(results[index])).map(category => category.sheet);
  const products = results.flatMap(result => Array.isArray(result) ? result : result.products);
  if (failedCategories.length === CATEGORIES.length && !products.length) throw new Error("Catalog unavailable");
  return { products, failedCategories };
}

export const useProductCatalog = (enabled = true) => {
  const client = useQueryClient();
  return useQuery({
    queryKey: ["all-products"], queryFn: () => fetchCatalog(client),
    networkMode: "always", staleTime: FRESH_MS, gcTime: 10 * 60 * 1000, refetchOnWindowFocus: false, retry: 1, enabled,
  });
};

export const SEARCH_CATEGORIES = CATEGORIES.map(c => c.label);
