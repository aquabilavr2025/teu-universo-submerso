import { useGoogleSheet } from "./useGoogleSheet";
import { CATALOG_CATEGORIES } from "@/lib/categories";
import { findRouteProduct, getProductCategory } from "@/lib/productRoute";
import { isPermanentProductId } from "@/lib/productIdentity";
import { useProductCatalog } from "./useProductSearch";

export function useRouteProduct(categoryPath: string, id?: string, slug?: string) {
  const category = CATALOG_CATEGORIES.find(c => getProductCategory(c.path) === categoryPath);
  const local = useGoogleSheet(category?.sheet ?? "", !!category);
  const match = findRouteProduct(local.data ?? [], id, slug);
  // A permanent ID may have moved to another sheet. Legacy links can also be resolved there.
  const fallback = useProductCatalog(!category || (!match && (local.isSuccess || local.isError)));
  const moved = id && isPermanentProductId(id)
    ? (fallback.data?.products ?? []).filter(p => p.routeId === id) : [];
  const product = match && category
    ? { ...match, category: category.label, categoryPath: category.path, sheet: category.sheet }
    : moved.length === 1 ? moved[0]
    : findRouteProduct((fallback.data?.products ?? []).filter(p => getProductCategory(p.categoryPath) === categoryPath), id, slug);
  const needsFallback = !match && (!category || local.isSuccess || local.isError);
  return {
    product,
    isLoading: !product && (category ? local.isLoading : false) || (needsFallback && fallback.isLoading),
    isError: !product && (local.isError || (needsFallback && fallback.isError)),
    incomplete: !product && needsFallback && !!fallback.data?.failedCategories.length,
    stale: !!product && (match ? local.isStale || local.isError : fallback.isStale || fallback.isError),
    isFetching: local.isFetching || (needsFallback && fallback.isFetching),
    refetch: () => { if (category) void local.refetch(); if (needsFallback) void fallback.refetch(); },
  };
}
