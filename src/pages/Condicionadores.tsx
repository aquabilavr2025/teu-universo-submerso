import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const Condicionadores = () => (
  <CategoryPageTemplate
    category={CATEGORIES["condicionadores"]}
    subtitle="Mantém a qualidade da água e nutre as tuas plantas com os nossos produtos especializados."
    emptyMessage="Nenhum condicionador disponível de momento."
  />
);

export default Condicionadores;
