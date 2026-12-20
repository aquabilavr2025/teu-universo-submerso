import { slugify } from "./slug";

const PERMANENT_ID = /^p-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const isPermanentProductId = (value: string): boolean =>
  PERMANENT_ID.test(value.trim());

/** Assign identities within a sheet. Ambiguous names cannot be used as fallback links. */
export function assignProductIdentities(
  sheetName: string,
  rows: { name: string; permanentId?: string }[],
): { id: string; routeId: string }[] {
  const ids = new Map<string, number>();
  const names = new Map<string, number>();
  for (const row of rows) {
    const id = (row.permanentId ?? "").trim().toLowerCase();
    const name = slugify(row.name);
    if (isPermanentProductId(id)) ids.set(id, (ids.get(id) ?? 0) + 1);
    if (name) names.set(name, (names.get(name) ?? 0) + 1);
  }

  return rows.map((row) => {
    const permanentId = (row.permanentId ?? "").trim().toLowerCase();
    const name = slugify(row.name);
    const routeId = isPermanentProductId(permanentId) && ids.get(permanentId) === 1
      ? permanentId
      : name && names.get(name) === 1 ? `n-${name}` : "";
    const id = isPermanentProductId(routeId)
      ? routeId
      : routeId ? `${slugify(sheetName)}:${routeId}` : "";
    return { routeId, id };
  });
}
