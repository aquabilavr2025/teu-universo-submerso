import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const TroncosRochas = () => (
  <CategoryPageTemplate
    category={CATEGORIES["troncos-rochas"]}
    subtitle="Troncos e rochas naturais para dar vida e estrutura ao hardscape do teu aquário."
    emptyMessage="Nenhum tronco ou rocha disponível de momento."
  />
);

export default TroncosRochas;
