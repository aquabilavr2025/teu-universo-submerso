import { describe, expect, it } from "vitest";
import { assignProductIdentities, isPermanentProductId } from "@/lib/productIdentity";
import { findRouteProduct } from "@/lib/productRoute";
import { migrateCartIds } from "@/lib/migrateCartIds";

const first = "p-11111111-1111-4111-8111-111111111111";
const second = "p-22222222-2222-4222-8222-222222222222";

describe("product identity", () => {
  it("keeps IDs when rows move", () => {
    const rows = [{ name: "Neon", permanentId: first }, { name: "Betta", permanentId: second }];
    const original = assignProductIdentities("peixes", rows);
    expect(assignProductIdentities("peixes", [...rows].reverse())).toEqual([...original].reverse());
    expect(original[0]).toEqual({ id: first, routeId: first });
    expect(assignProductIdentities("outros", rows)[0]).toEqual(original[0]);
  });

  it("uses unique names for missing or duplicate IDs and disables ambiguous names", () => {
    const identities = assignProductIdentities("peixes", [
      { name: "Neon", permanentId: first },
      { name: "Betta", permanentId: first },
      { name: "Tetra" },
      { name: "Tétra" },
    ]);
    expect(identities.map((item) => item.routeId)).toEqual(["n-neon", "n-betta", "", ""]);
    expect(isPermanentProductId("123")).toBe(false);
  });

  it("resolves old links by unique name instead of the current row", () => {
    const products = [{ routeId: second, name: "Betta" }, { routeId: first, name: "Neon" }];
    expect(findRouteProduct(products, "1", "neon")?.routeId).toBe(first);
    expect(findRouteProduct(products, "n-neon", "neon")?.routeId).toBe(first);
    expect(findRouteProduct(products, first, "old-name")?.name).toBe("Neon");
    expect(findRouteProduct([...products, { routeId: "other", name: "Neon" }], "1", "neon")).toBeUndefined();
    expect(findRouteProduct(products, "1", "missing")).toBeUndefined();
  });

  it("migrates only uniquely matching legacy cart entries in the same category", () => {
    const cart = [{ id: "peixes-1", name: "Neon", price: "2€", priceCents: 200, image: "", quantity: 2 }];
    const products = [{ id: first, name: "Neon", category: "Peixes" }];
    expect(migrateCartIds(cart, products)[0].id).toBe(first);
    expect(migrateCartIds(cart, [...products, { id: second, name: "Neon", category: "Peixes" }])).toEqual(cart);
    expect(migrateCartIds(cart, [{ id: first, name: "Neon", category: "Plantas" }])).toEqual(cart);
    expect(migrateCartIds([{ ...cart[0], id: "peixes:n-neon" }], products)[0].id).toBe(first);
    expect(migrateCartIds([{ ...cart[0], id: `peixes:${first}` }], products)[0].id).toBe(first);
    expect(migrateCartIds([{ ...cart[0], id: `peixes:${first}` }], [
      { id: first, name: "Neon", category: "Outros" },
    ])[0].id).toBe(first);
    expect(cart[0].id).toBe("peixes-1");
  });
});
