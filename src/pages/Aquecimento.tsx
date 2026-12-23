import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const Aquecimento = () => (
  <CategoryPageTemplate
    category={CATEGORIES["aquecimento"]}
    subtitle="Mantém a temperatura ideal do teu aquário com os nossos aquecedores e termómetros."
    emptyMessage="Nenhum produto de aquecimento disponível de momento."
  />
);

export default Aquecimento;
