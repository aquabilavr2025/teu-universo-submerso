import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const Alimentacao = () => (
  <CategoryPageTemplate
    category={CATEGORIES["alimentacao"]}
    subtitle="Nutrição de qualidade para manter os teus peixes saudáveis e vibrantes."
    emptyMessage="Nenhum alimento disponível de momento."
  />
);

export default Alimentacao;
