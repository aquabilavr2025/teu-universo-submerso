import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const Aquarios = () => (
  <CategoryPageTemplate
    category={CATEGORIES["aquarios"]}
    subtitle="Descobre a nossa seleção de aquários e móveis para criar o setup perfeito."
    emptyMessage="Nenhum aquário disponível de momento."
  />
);

export default Aquarios;
