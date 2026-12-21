import { describe, expect, it } from "vitest";
import { parsePriceCents, formatPriceCents } from "@/lib/prices";
import { buildWhatsAppMessage, cartTotalCents, restoreCartPrices } from "@/lib/cartPrices";

describe("sheet prices", () => {
  it.each([
    ["0", 0], ["2,50€", 250], ["€ 2.5", 250], ["1250", 125000],
    ["1 250,50 €", 125050], ["1\u00a0250,50 €", 125050], ["1\u202f250,50", 125050],
    ["12 34,50", null], ["1.250,50", 125050], ["1,250.50", 125050], ["1.250", 125000],
    ["", null], ["por confirmar", null], ["-2", null], ["12,3456", null],
    ["1.2.3", null], ["2€ extra", null], [null, null],
  ])("parses %s as %s cents", (input, expected) => {
    expect(parsePriceCents(input)).toBe(expected);
  });

  it("labels unknown prices and preserves genuine zero", () => {
    expect(formatPriceCents(null)).toBe("Preço sob consulta");
    expect(formatPriceCents(0)).toMatch(/0,00\s*€/);
  });
});

describe("cart pricing", () => {
  const item = { id: "p1", name: "Neon", image: "", price: "", priceCents: 25, quantity: 3 };

  it("uses integer cents for totals and quotes", () => {
    expect(cartTotalCents([item])).toBe(75);
    expect(buildWhatsAppMessage([item])).toMatch(/Total: 0,75\s*€/);
    const unknown = { ...item, id: "p2", name: "Betta", priceCents: null };
    expect(cartTotalCents([item, unknown])).toBeNull();
    const message = buildWhatsAppMessage([item, unknown]);
    expect(message).toContain("Betta - 3x - Preço sob consulta");
    expect(message).not.toContain("Total:");
    expect(message).toContain("orçamento");
  });

  it("restores old prices and treats ambiguous legacy zero as unknown", () => {
    const restored = restoreCartPrices([
      { id: "a", name: "A", price: "2,50€", priceValue: 2.5, quantity: 1 },
      { id: "b", name: "B", price: "0€", priceValue: 0, quantity: 1 },
      { ...item, priceCents: 0 },
    ]);
    expect(restored.map((entry) => entry.priceCents)).toEqual([250, null, 0]);
  });
});
