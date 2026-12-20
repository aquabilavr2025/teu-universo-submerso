import type { CartItem } from "@/contexts/CartContext";

type CatalogIdentity = { id: string; name: string };

/** A row-number cart entry is safe to migrate only when its category and name match once. */
export function migrateCartIds(items: CartItem[], products: CatalogIdentity[]): CartItem[] {
  let changed = false;
  const migrated: CartItem[] = [];
  for (const item of items) {
    const legacy = /^(.*)-\d+$/.exec(item.id);
    const temporary = /^([^:]+):n-/.exec(item.id);
    const category = temporary?.[1] ?? (legacy && !item.id.includes(":") ? legacy[1] : null);
    const matches = category
      ? products.filter((product) =>
          product.id.startsWith(`${category}:`) && product.name === item.name)
      : [];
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
