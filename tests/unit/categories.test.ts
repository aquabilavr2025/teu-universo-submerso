import { describe, expect, it } from "vitest";
import { CATALOG_CATEGORIES, CATEGORIES } from "@/lib/categories";
import { LEGACY_PLANT_TABS, PLANT_SUBCATEGORIES } from "@/lib/plantCategories";

describe("catalog categories", () => {
  it("has unique sheets and paths and includes every category", () => {
    expect(new Set(CATALOG_CATEGORIES.map(c => c.sheet)).size).toBe(CATALOG_CATEGORIES.length);
    expect(new Set(CATALOG_CATEGORIES.map(c => c.path)).size).toBe(CATALOG_CATEGORIES.length);
    for (const category of Object.values(CATEGORIES)) {
      expect(CATALOG_CATEGORIES).toContain(category);
    }
  });

  it("uses the plant page sheets and preserves legacy tabs", () => {
    for (const plant of PLANT_SUBCATEGORIES) {
      expect(CATALOG_CATEGORIES).toContainEqual(expect.objectContaining({
        sheet: plant.sheet, path: `/plantas/${plant.slug}`,
      }));
      expect(Object.values(LEGACY_PLANT_TABS)).toContain(plant.slug);
    }
    expect(CATEGORIES.iluminacao.sheet).toBe("Iluminação");
    expect(CATEGORIES.alimentacao.sheet).toBe("alimentação");
  });
});
