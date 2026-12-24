import { parseInventory, SHEET_ID } from "./spreadsheet";
import { FRESH_MS } from "./catalogCache";

export async function fetchSheetData(sheetName: string) {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}&_t=${Date.now()}`;
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`Failed to fetch spreadsheet data for ${sheetName}`);
  return parseInventory(await response.text(), sheetName);
}

export const sheetOptions = (sheetName: string) => ({
  queryKey: ["sheet-inventory", sheetName],
  queryFn: () => fetchSheetData(sheetName),
  staleTime: FRESH_MS,
  gcTime: 30 * 60 * 1000,
  networkMode: "always" as const,
  refetchOnWindowFocus: false,
  retry: 1,
});
