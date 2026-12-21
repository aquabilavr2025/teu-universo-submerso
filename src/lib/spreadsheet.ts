import { assignProductIdentities } from "./productIdentity";
import { formatPriceCents, parsePriceCents } from "./prices";

export const SHEET_ID = "1hyIToXk4yncsHUfQdokrKWk1QYdWwTvIVwfegJVA1xU";

export interface ProductItem {
  id: string;
  routeId: string;
  image: string;
  name: string;
  price: string;
  priceCents: number | null;
  description: string;
  stock: number | null;
}

/** Read quoted CSV fields, including escaped quotes and embedded newlines. */
export function parseCSV(csv: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  const input = csv.replace(/^\uFEFF/, "");
  const finishRow = () => {
    row.push(field);
    if (row.some(cell => cell.trim())) rows.push(row);
    row = [];
    field = "";
  };
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (quoted) {
      if (char === '"' && input[i + 1] === '"') {
        field += '"';
        i++;
      } else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"' && field === "") quoted = true;
    else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && input[i + 1] === "\n") i++;
      finishRow();
    } else field += char;
  }
  if (quoted) throw new Error("Unclosed CSV field");
  finishRow();
  return rows;
}

export function convertDriveLink(link: string, width = 800): string {
  if (!link || link.includes("thumbnail?id=")) return link;
  const id = /\/d\/([a-zA-Z0-9_-]+)/.exec(link)?.[1] ?? /[?&]id=([a-zA-Z0-9_-]+)/.exec(link)?.[1];
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w${width}` : link;
}

const headerLabels = new Set([
  "imagem", "image", "foto", "photo", "link", "nome", "name", "produto", "product",
  "preco", "price", "valor", "quantidade", "quantity", "stock", "descricao", "description", "product id",
]);

export function isHeaderRow(row: string[]): boolean {
  const matches = row.filter(cell => headerLabels.has(
    cell.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""),
  ));
  return matches.length >= 2;
}

const cleanName = (text: string) => text.replace(/<[^>]*>/g, "")
  .replace(/&[a-zA-Z]+;/g, " ").replace(/[\u200B-\u200D\uFEFF\u00A0]/g, "")
  .replace(/\s+/g, " ").trim();

const cleanDescription = (text: string) => text.replace(/<br\s*\/?>/gi, "\n")
  .replace(/<\/p>/gi, "\n").replace(/<[^>]*>/g, "").replace(/&nbsp;/gi, " ")
  .replace(/\r\n?/g, "\n").replace(/[\u200B-\u200D\uFEFF]/g, "")
  .replace(/[ \t]+/g, " ").replace(/\n[ \t]*/g, "\n").replace(/\n{3,}/g, "\n\n").trim();

export function parseInventory(csv: string, sheetName: string): ProductItem[] {
  const rows = parseCSV(csv);
  const data = rows.length && isHeaderRow(rows[0]) ? rows.slice(1) : rows;
  const names = data.map(row => cleanName(row[1] ?? ""));
  const identities = assignProductIdentities(sheetName, data.map((row, index) => ({
    name: names[index], permanentId: row[5],
  })));
  return data.map((row, index) => {
    const priceCents = parsePriceCents(row[2]);
    const stock = row[4]?.trim() ? parseInt(row[4], 10) : NaN;
    return {
      ...identities[index], image: convertDriveLink(row[0]?.trim() ?? ""), name: names[index],
      price: formatPriceCents(priceCents), priceCents,
      description: cleanDescription(row[3] ?? ""), stock: Number.isNaN(stock) ? null : stock,
    };
  }).filter(item => item.name.length > 0);
}
