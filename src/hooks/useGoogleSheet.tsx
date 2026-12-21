import { useQuery } from "@tanstack/react-query";
import { parseInventory, SHEET_ID } from "@/lib/spreadsheet";
import type { ProductItem } from "@/lib/spreadsheet";
export type { ProductItem } from "@/lib/spreadsheet";

// Sheet names exactly as they appear in Google Sheets (case-sensitive)
const SHEET_NAMES: Record<string, string> = {
  peixes: "peixes",
  plantas: "plantas",
  "plantas-vaso": "Plantas em Vaso",
  "plantas-vitro": "Plantas in Vitro",
  "plantas-clip": "Plantas em Clip",
  alimentação: "alimentação",
  condicionadores: "condicionadores",
  fertilizantes: "fertilizantes",
  iluminação: "Iluminação",
  substratos: "substratos",
  "Testes/Medicamentos": "Testes/Medicamentos",
  "Aquários": "Aquários",
  "Aquecimento": "Aquecimento",
  "Acessórios": "Acessórios",
  "Co2": "Co2",
  "Alimentação Congelada": "Alimentação Congelada",
  "Troncos/Rochas": "Troncos/Rochas",
  "Filtragem": "Filtragem",
  "Jix/Sobo": "Jix/Sobo",
};

const fetchSheetData = async (tabName: string): Promise<ProductItem[]> => {
  const sheetName = SHEET_NAMES[tabName] || tabName;
  const timestamp = Date.now();
  
  const encodedSheetName = encodeURIComponent(sheetName);
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodedSheetName}&_t=${timestamp}`;
  
  const response = await fetch(url, {
    cache: "no-store",
    headers: {
      "Cache-Control": "no-cache, no-store, must-revalidate",
      "Pragma": "no-cache",
    },
  });
  
  if (!response.ok) {
    console.error(`Failed to fetch sheet ${sheetName}: ${response.status}`);
    throw new Error(`Failed to fetch spreadsheet data for ${sheetName}`);
  }
  
  return parseInventory(await response.text(), sheetName);
};

export const useGoogleSheet = (tabName: string) => {
  return useQuery({
    queryKey: ["sheet-inventory", tabName],
    queryFn: () => fetchSheetData(tabName),

    // Consider the inventory fresh for 5 minutes.
    staleTime: 5 * 60 * 1000,

    // Keep inactive inventory in memory for 30 minutes.
    gcTime: 30 * 60 * 1000,

    // Do not reload when returning to the page.
    refetchOnMount: false,

    // Do not reload when returning to the browser tab.
    refetchOnWindowFocus: false,

    retry: 2,
  });
};
