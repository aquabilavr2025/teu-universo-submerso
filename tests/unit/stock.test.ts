import { describe, expect, it } from "vitest";
import { parseStockFlag, stockLabel } from "@/lib/stock";
import { parseInventory } from "@/lib/spreadsheet";

describe("stock flags", () => {
  it.each([
    ["1", 1, "Em Stock"], [" 0 ", 0, "Sob Encomenda"],
    ["", null, "Disponibilidade a confirmar"], [undefined, null, "Disponibilidade a confirmar"],
    ["2", null, "Disponibilidade a confirmar"], ["1 item", null, "Disponibilidade a confirmar"],
    ["-1", null, "Disponibilidade a confirmar"], ["0.5", null, "Disponibilidade a confirmar"],
  ])("interprets %s as a flag", (value, flag, label) => {
    expect(parseStockFlag(value)).toBe(flag);
    expect(stockLabel(parseStockFlag(value))).toBe(label);
  });

  it("uses the same flags when reading inventory", () => {
    const items = parseInventory('"/a","Neon","2","","1"\n"/b","Betta","3","","0"\n"/c","Tetra","4","","2"', "peixes");
    expect(items.map(item => item.stock)).toEqual([1, 0, null]);
    expect(stockLabel(2)).toBe("Disponibilidade a confirmar");
  });
});
