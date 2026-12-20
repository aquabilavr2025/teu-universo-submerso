import { describe, expect, it } from "vitest";
import { getProductPath } from "@/lib/productRoute";
import { slugify } from "@/lib/slug";

describe("catalog URLs", () => {
  it("normalizes Portuguese names and punctuation", () => {
    expect(slugify("Testes/Medicamentos")).toBe("testes-medicamentos");
    expect(slugify("Alimentação Congelada")).toBe("alimentacao-congelada");
  });

  it("keeps plant subcategories in product links", () => {
    expect(getProductPath("/plantas/in-vitro", "2", "Anúbia Nana"))
      .toBe("/plantas/in-vitro/2/anubia-nana");
  });
});
