import { afterEach, describe, expect, it, vi } from "vitest";
import { validateCheckout } from "@/lib/validateCheckout";
import type { CartItem } from "@/contexts/cart-context";

const item: CartItem = { id: "p-11111111-1111-4111-8111-111111111111", name: "Neon",
  image: "", quantity: 2, price: "2 €", priceCents: 200, sheet: "peixes", stock: 1 };
const csv = `"Imagem","Nome","Preço","Descrição","Stock","Product ID"
"","Neon","3","Peixe","0","${item.id}"`;

afterEach(() => vi.unstubAllGlobals());

describe("checkout validation", () => {
  it("fetches fresh prices and stock even when the cart has cached values", async () => {
    const fetch = vi.fn().mockResolvedValue(new Response(csv));
    vi.stubGlobal("fetch", fetch);
    const [updated] = await validateCheckout([item, { ...item, quantity: 1 }]);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0][1].cache).toBe("no-store");
    expect(updated).toMatchObject({ priceCents: 300, stock: 0 });
  });

  it("resolves legacy cart IDs before checking prices", async () => {
    vi.stubGlobal("fetch", vi.fn().mockImplementation(async (url: string) =>
      new Response(new URL(url).searchParams.get("sheet") === "peixes" ? csv : "")));
    const [updated] = await validateCheckout([{ ...item, id: "peixes-1", sheet: undefined }]);
    expect(updated).toMatchObject({ id: item.id, sheet: "peixes", priceCents: 300 });
  });

  it("rejects unavailable sheets and missing products", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 503 })));
    await expect(validateCheckout([item])).rejects.toThrow();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("")));
    await expect(validateCheckout([item])).rejects.toThrow();
  });
});
