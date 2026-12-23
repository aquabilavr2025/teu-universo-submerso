import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const Peixes = () => (
  <CategoryPageTemplate
    category={CATEGORIES["peixes"]}
    subtitle="Descobre a nossa coleção de espécies tropicais e de água fria. Qualidade e saúde garantidas."
    emptyMessage="Nenhum peixe disponível de momento."
  />
);

export default Peixes;
