import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const Iluminacao = () => (
  <CategoryPageTemplate
    category={CATEGORIES["iluminacao"]}
    subtitle={"• Iluminação profissional\n• Soluções para o teu aquário\n• Desempenho sem compromissos"}
    emptyMessage="Nenhum produto de iluminação disponível de momento."
  />
);

export default Iluminacao;