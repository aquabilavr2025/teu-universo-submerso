import type { CartItem } from "@/contexts/cart-context";
import { CATALOG_CATEGORIES } from "./categories";
import { fetchSheetData } from "./sheetInventory";
import { migrateCartIds } from "./migrateCartIds";
import { formatPriceCents } from "./prices";

export async function validateCheckout(items: CartItem[]): Promise<CartItem[]> {
  // Old carts lack a sheet name. Resolve those against all sheets using fresh data.
  const sheets = items.some(item => !item.sheet)
    ? CATALOG_CATEGORIES.map(category => category.sheet)
    : [...new Set(items.map(item => item.sheet!))];
  if (sheets.some(sheet => !CATALOG_CATEGORIES.some(category => category.sheet === sheet))) {
    throw new Error("Unknown sheet");
  }
  const inventories = await Promise.all(sheets.map(async sheet => ({
    sheet, products: await fetchSheetData(sheet),
  })));
  const migrated = migrateCartIds(items, inventories.flatMap(entry =>
    entry.products.map(product => ({ id: product.id, name: product.name, category: entry.sheet }))));
  return migrated.map(item => {
    const matches = inventories.filter(entry => !item.sheet || entry.sheet === item.sheet)
      .flatMap(entry => entry.products.filter(product => product.id === item.id)
        .map(product => ({ product, sheet: entry.sheet })));
    if (matches.length !== 1) throw new Error("Product could not be verified");
    const { product, sheet } = matches[0];
    return { ...item, sheet, stock: product.stock, priceCents: product.priceCents,
      price: formatPriceCents(product.priceCents) };
  });
}
