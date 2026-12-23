import type { CartItem } from "@/contexts/cart-context";
import { isPermanentProductId } from "./productIdentity";
import { slugify } from "./slug";

type CatalogIdentity = { id: string; name: string; category: string };

/** Migrate old IDs only when the catalog identifies one product. */
export function migrateCartIds(items: CartItem[], products: CatalogIdentity[]): CartItem[] {
  let changed = false;
  const migrated: CartItem[] = [];
  for (const item of items) {
    const scoped = /^([^:]+):(.+)$/.exec(item.id);
    const legacy = /^(.*)-\d+$/.exec(item.id);
    let matches: CatalogIdentity[] = [];
    if (scoped && isPermanentProductId(scoped[2])) {
      matches = products.filter((product) => product.id === scoped[2].toLowerCase());
    } else {
      const category = scoped?.[2].startsWith("n-") ? scoped[1]
        : !scoped && legacy ? legacy[1] : null;
      if (category) {
        matches = products.filter((product) =>
          slugify(product.category) === category && product.name === item.name);
      }
    }
    const id = matches.length === 1 ? matches[0].id : item.id;
    if (id !== item.id) changed = true;
    const existing = migrated.find((entry) => entry.id === id);
    if (existing) {
      changed = true;
      existing.quantity += item.quantity;
    } else {
      migrated.push({ ...item, id });
    }
  }
  return changed ? migrated : items;
}
