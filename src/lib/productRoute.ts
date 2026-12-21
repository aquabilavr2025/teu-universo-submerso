import { slugify } from "@/lib/slug";

export const getProductCategory = (categoryPath: string): string =>
  categoryPath
    .split("/")
    .filter(Boolean)
    .map((segment) => slugify(segment))
    .join("/");

export const getProductSlug = (name: string): string => slugify(name);

export const getProductPath = (
  categoryPath: string,
  id: string,
  name: string,
): string =>
  `/${getProductCategory(categoryPath)}/${id}/${getProductSlug(name)}`;

/** Old row-number links are resolved by name only, when the name is unique. */
export function findRouteProduct<T extends { routeId: string; name: string }>(
  products: T[], routeId: string | undefined, slug: string | undefined,
): T | undefined {
  if (!routeId || !slug) return undefined;
  if (/^\d+$/.test(routeId)) {
    const matches = products.filter((item) => getProductSlug(item.name) === slug);
    return matches.length === 1 ? matches[0] : undefined;
  }
  const exact = products.find((item) => item.routeId === routeId);
  if (exact) return exact;
  // A name-based link can still resolve after the sheet receives permanent IDs.
  if (routeId === `n-${slug}`) {
    const matches = products.filter((item) => getProductSlug(item.name) === slug);
    return matches.length === 1 ? matches[0] : undefined;
  }
  return undefined;
}
