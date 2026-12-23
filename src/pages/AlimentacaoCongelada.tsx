import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const AlimentacaoCongelada = () => (
  <CategoryPageTemplate
    category={CATEGORIES["alimentacao-congelada"]}
    subtitle="Alimentos congelados de alta qualidade para uma dieta variada e nutritiva dos teus peixes."
    emptyMessage="Nenhum alimento congelado disponível de momento."
  />
);

export default AlimentacaoCongelada;
