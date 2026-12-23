import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const Substratos = () => (
  <CategoryPageTemplate
    category={CATEGORIES["substratos"]}
    subtitle={"• Substratos férteis e inertes\n• Qualidade comprovada\n• Base ideal para aquários saudáveis"}
    emptyMessage="Nenhum substrato disponível de momento."
  />
);

export default Substratos;
