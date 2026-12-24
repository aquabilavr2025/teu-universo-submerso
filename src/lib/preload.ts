import type { QueryClient } from "@tanstack/react-query";
import { isSlowConnection } from "./catalogCache";
import { sheetOptions } from "./sheetInventory";
import { CATALOG_CATEGORIES } from "./categories";

function canPreload() {
  return navigator.onLine && !isSlowConnection();
}

export function preloadCategory(client: QueryClient, path: string) {
  if (!canPreload()) return;
  const category = CATALOG_CATEGORIES.find(entry => entry.path === path);
  if (category) void client.prefetchQuery(sheetOptions(category.sheet));
}

export function preloadProduct(image: string) {
  if (!canPreload()) return;
  void import("@/pages/Produto");
  if (image) new Image().src = image;
}
