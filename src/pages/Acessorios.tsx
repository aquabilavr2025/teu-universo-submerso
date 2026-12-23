import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const Acessorios = () => (
  <CategoryPageTemplate
    category={CATEGORIES["acessorios"]}
    subtitle="Descobre a nossa gama de acessórios para o teu aquário. Tudo o que precisas num só lugar."
    emptyMessage="Nenhum acessório disponível de momento."
  />
);

export default Acessorios;
