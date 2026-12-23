import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const Co2 = () => (
  <CategoryPageTemplate
    category={CATEGORIES["co2"]}
    subtitle="Sistemas e acessórios de CO2 para potenciar o crescimento das tuas plantas aquáticas."
    emptyMessage="Nenhum produto de CO2 disponível de momento."
  />
);

export default Co2;
