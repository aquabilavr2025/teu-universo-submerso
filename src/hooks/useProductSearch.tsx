import { useQuery } from "@tanstack/react-query";
import { CATALOG_CATEGORIES as CATEGORIES } from "@/lib/categories";
import { parseInventory, SHEET_ID, type ProductItem } from "@/lib/spreadsheet";

export interface SearchableProduct extends ProductItem {
  id: string;
  category: string;
  categoryPath: string;

}

// Fetch all products from all sheets
const fetchAllProducts = async () => {
  const fetchPromises = CATEGORIES.map(async (category) => {
    try {
      const encodedSheetName = encodeURIComponent(category.sheet);
      const timestamp = Date.now();
      const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodedSheetName}&_t=${timestamp}`;
      
      const response = await fetch(url, {
        cache: "no-store",
        headers: {
          "Cache-Control": "no-cache, no-store, must-revalidate",
          "Pragma": "no-cache",
        },
      });
      
      if (!response.ok) return null;
      
      const items = parseInventory(await response.text(), category.sheet);
      return items.map(item => ({ ...item, category: category.label, categoryPath: category.path })).filter(item => {
          const name = item.name.trim();
            //Validação que checka se os nomes são apenas números ou símbolos
          return (
            item.routeId !== "" &&
            name.length >= 2 &&
            /[\p{L}\p{N}]/u.test(name) &&
            !/^[\d\s€$.,;"']+$/.test(name)
          );
        });
    } catch (error) {
      console.error(`Error fetching ${category.sheet}:`, error);
      return null;
    }
  });
  
  const results = await Promise.all(fetchPromises);
  const failedCategories = CATEGORIES.filter((_, index) => results[index] === null).map(category => category.sheet);
  if (failedCategories.length === CATEGORIES.length) throw new Error("Catalog unavailable");
  return { products: results.flatMap(items => items ?? []), failedCategories };
};

const catalogOptions = {
  queryKey: ["all-products"],
  queryFn: fetchAllProducts,
  staleTime: 5 * 60 * 1000,
  gcTime: 10 * 60 * 1000,
  refetchOnWindowFocus: false,
  retry: 1,
};

export const useProductCatalog = (enabled = true) => useQuery({ ...catalogOptions, enabled });
const selectProducts = (catalog: Awaited<ReturnType<typeof fetchAllProducts>>) => catalog.products;
export const useAllProducts = (enabled = true) => useQuery({ ...catalogOptions, select: selectProducts, enabled });

export const SEARCH_CATEGORIES = CATEGORIES.map(c => c.label);
