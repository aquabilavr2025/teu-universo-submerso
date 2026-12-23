import { CATEGORIES } from "@/lib/categories";
import CategoryPageTemplate from "@/components/catalog/CategoryPageTemplate";

const TestesMedicamentos = () => (
  <CategoryPageTemplate
    category={CATEGORIES["testes-medicamentos"]}
    subtitle={"• Kits de teste rigorosos\n• Medicamentos especializados\n• Monitorize a saúde aquática"}
    emptyMessage="Nenhum teste ou medicamento disponível de momento."
  />
);

export default TestesMedicamentos;
