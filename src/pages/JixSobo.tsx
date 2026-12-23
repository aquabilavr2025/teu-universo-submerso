import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const JixSobo = () => (
  <CategoryPageTemplate
    category={CATEGORIES["jix-sobo"]}
    subtitle="Equipamento e acessórios das marcas Jix e Sobo, selecionados para o teu aquário."
    emptyMessage="Nenhum produto Jix/Sobo disponível de momento."
  />
);

export default JixSobo;
