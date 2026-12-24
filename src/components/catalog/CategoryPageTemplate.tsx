import type { CATEGORIES } from "@/lib/categories";
import Layout from "@/components/layout/Layout";
import PageHero from "@/components/ui/PageHero";
import StaleNotice from "@/components/catalog/StaleNotice";
import ProductGrid from "@/components/catalog/ProductGrid";
import CatalogBreadcrumbs from "@/components/catalog/CatalogBreadcrumbs";
import { useGoogleSheet, type ProductItem } from "@/hooks/useGoogleSheet";

export interface CategoryPageTemplateProps {
  category: (typeof CATEGORIES)[keyof typeof CATEGORIES];
  subtitle?: string;
  emptyMessage?: string;
}

const CategoryPageTemplate = ({
  category: { sheet, label: title, path: href },
  subtitle,
  emptyMessage = "Nenhum produto disponível de momento.",
}: CategoryPageTemplateProps) => {
  const { data: inventory, isLoading, isError, isStale, refetch, isFetching } =
    useGoogleSheet(sheet);

  const items: ProductItem[] = inventory ?? [];

  return (
    <Layout>
      <PageHero title={title} subtitle={subtitle} />

      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <CatalogBreadcrumbs items={[{ label: title }]} />

          {inventory && (isStale || isError) && <StaleNotice retry={() => void refetch()} fetching={isFetching} />}
          <ProductGrid
            items={items}
            isLoading={isLoading}
            isError={isError && !inventory}
            isFetching={isFetching && !isLoading}
            refetch={refetch}
            href={href}
            emptyMessage={emptyMessage}
          />
        </div>
      </section>
    </Layout>
  );
};

export default CategoryPageTemplate;
