import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";
import { CATEGORIES } from "@/lib/categories";

const Filtragem = () => (
  <CategoryPageTemplate
    category={CATEGORIES.filtragem}
    subtitle="Filtros, bombas e massas filtrantes para manter a água do teu aquário sempre cristalina."
    emptyMessage="Nenhum produto de filtragem disponível de momento."
  />
);

export default Filtragem;
