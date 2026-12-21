import { describe, expect, it } from "vitest";
import { convertDriveLink, isHeaderRow, parseCSV, parseInventory } from "@/lib/spreadsheet";

describe("spreadsheet parsing", () => {
  it("reads BOM, escaped quotes, commas and multiline fields across line endings", () => {
    expect(parseCSV('\uFEFF"A","B"\r\n"Neon, ""azul""","linha 1\r\nlinha 2"\r\n\r\nC,6"')).toEqual([
      ["A", "B"], ['Neon, "azul"', "linha 1\r\nlinha 2"], ["C", '6"'],
    ]);
    expect(() => parseCSV('"unfinished')).toThrow("Unclosed CSV field");
  });

  it("recognizes headers without dropping a first product containing header words", () => {
    expect(isHeaderRow(["Imagem", "Nome", "Preço", "Descrição", "Stock"])).toBe(true);
    expect(isHeaderRow(["/images/neon.png", "Filtro de água", "2"])).toBe(false);
    const items = parseInventory('"/images/neon.png","Filtro de água","2"', "Filtragem");
    expect(items).toHaveLength(1);
    expect(items[0].name).toBe("Filtro de água");
  });

  it("maps inventory consistently with IDs, prices and multiline descriptions", () => {
    const id = "p-11111111-1111-4111-8111-111111111111";
    const csv = `"Imagem","Nome","Preço","Descrição","Stock","Product ID"
"https://drive.google.com/file/d/abc/view","Neon","1 250,50 €","Linha 1<br>Linha 2","1","${id}"`;
    expect(parseInventory(csv, "peixes")).toEqual([expect.objectContaining({
      id, routeId: id, name: "Neon", priceCents: 125050, stock: 1,
      description: "Linha 1\nLinha 2",
      image: "https://drive.google.com/thumbnail?id=abc&sz=w800",
    })]);
  });

  it("keeps image URLs and supports homepage thumbnail size", () => {
    expect(convertDriveLink("/placeholder.svg")).toBe("/placeholder.svg");
    expect(convertDriveLink("https://drive.google.com/open?id=abc", 1200))
      .toBe("https://drive.google.com/thumbnail?id=abc&sz=w1200");
    const thumbnail = "https://drive.google.com/thumbnail?id=abc&sz=w400";
    expect(convertDriveLink(thumbnail)).toBe(thumbnail);
  });
});
