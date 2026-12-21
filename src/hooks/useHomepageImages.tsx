import { useQuery } from "@tanstack/react-query";
import { convertDriveLink, parseCSV, SHEET_ID } from "@/lib/spreadsheet";

export interface HomepageImage {
  label: string;
  imageUrl: string;
}

const SHEET_NAME = "Fotos Página Inicial";

// Image label mapping (lowercase for matching)
const IMAGE_LABELS = {
  loja: "hero",
  peixes: "fish",
  plantas: "plants",
  substratos: "substrates",
  filtros: "equipment",
  condicionadores: "conditioners",
  comidas: "food",
  "mundo aquático": "about",
} as const;

export type ImageKey = typeof IMAGE_LABELS[keyof typeof IMAGE_LABELS];

const fetchHomepageImages = async (): Promise<Record<ImageKey, string>> => {
  const timestamp = Date.now();
  const encodedSheetName = encodeURIComponent(SHEET_NAME);
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodedSheetName}&_t=${timestamp}`;
  
  console.log(`Fetching homepage images from: ${url}`);
  
  const response = await fetch(url, {
    cache: "no-store",
    headers: {
      "Cache-Control": "no-cache, no-store, must-revalidate",
      "Pragma": "no-cache",
    },
  });
  
  if (!response.ok) {
    console.error(`Failed to fetch homepage images: ${response.status}`);
    throw new Error("Failed to fetch homepage images");
  }
  
  const csvText = await response.text();
  console.log("Raw homepage images CSV:", csvText.substring(0, 500));
  
  const rows = parseCSV(csvText);
  
  // Initialize with empty strings
  const images: Record<ImageKey, string> = {
    hero: "",
    fish: "",
    plants: "",
    substrates: "",
    equipment: "",
    conditioners: "",
    food: "",
    about: "",
  };
  
  // Process all rows (no header row in this sheet)
  // Actual format: [Label], [Image URL], [Description]
  for (const row of rows) {
    const [label, imageUrl] = row;
    
    if (!label || !imageUrl) continue;
    
    const normalizedLabel = label.trim().toLowerCase();
    const imageKey = IMAGE_LABELS[normalizedLabel as keyof typeof IMAGE_LABELS];
    
    if (imageKey) {
      images[imageKey] = convertDriveLink(imageUrl.trim(), 1200);
      console.log(`Mapped ${label} -> ${imageKey}:`, images[imageKey]);
    }
  }
  
  console.log("Final homepage images:", images);
  
  return images;
};

export const useHomepageImages = () => {
  return useQuery({
    queryKey: ["homepage-images"],
    queryFn: fetchHomepageImages,
    staleTime: 1000 * 60 * 5, // 5 minutes cache for images
    gcTime: 1000 * 60 * 10,
    refetchOnWindowFocus: true,
    retry: 2,
  });
};
