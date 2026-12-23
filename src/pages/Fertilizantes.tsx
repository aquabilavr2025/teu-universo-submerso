import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const Fertilizantes = () => (
  <CategoryPageTemplate
    category={CATEGORIES["fertilizantes"]}
    subtitle="Nutre as tuas plantas com os nossos fertilizantes especializados."
    emptyMessage="Nenhum fertilizante disponível de momento."
  />
);

export default Fertilizantes;