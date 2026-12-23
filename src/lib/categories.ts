import { PLANT_SUBCATEGORIES } from "./plantCategories";

const category = (slug: string, label: string, sheet = label) => ({
  slug, label, sheet, path: `/${slug}`,
});

export const CATEGORIES = {
  peixes: category("peixes", "Peixes", "peixes"),
  alimentacao: category("alimentacao", "Alimentação", "alimentação"),
  condicionadores: category("condicionadores", "Condicionadores", "condicionadores"),
  fertilizantes: category("fertilizantes", "Fertilizantes", "fertilizantes"),
  iluminacao: category("iluminacao", "Iluminação"),
  substratos: category("substratos", "Substratos", "substratos"),
  "testes-medicamentos": category("testes-medicamentos", "Testes/Medicamentos"),
  aquarios: category("aquarios", "Aquários"),
  aquecimento: category("aquecimento", "Aquecimento"),
  acessorios: category("acessorios", "Acessórios"),
  co2: category("co2", "Co2"),
  "alimentacao-congelada": category("alimentacao-congelada", "Alimentação Congelada"),
  "troncos-rochas": category("troncos-rochas", "Troncos/Rochas"),
  filtragem: category("filtragem", "Filtragem"),
  "jix-sobo": category("jix-sobo", "Jix/Sobo"),
};

export const CATALOG_CATEGORIES = [
  CATEGORIES.peixes,
  ...[...PLANT_SUBCATEGORIES].reverse().map(plant => ({
    slug: plant.slug,
    label: `Plantas ${plant.label === "In Vitro" ? "in Vitro" : plant.label === "Em Vaso" ? "em Vaso" : "em Clip"}`,
    sheet: plant.sheet,
    path: `/plantas/${plant.slug}`,
  })),
  ...Object.values(CATEGORIES).slice(1),
];
