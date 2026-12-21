import StockBadge from "@/components/ui/StockBadge";
import { Card, CardContent } from "@/components/ui/card";
import { Link, useLocation } from "react-router-dom";
import { getProductPath } from "@/lib/productRoute";

interface ProductCardProps {
  routeId: string;
  image: string;
  name: string;
  price: string;
  description?: string;
  category?: string;
  quantity?: number;
  stock?: number | null;
  showWhatsAppButton?: boolean;
  showAddToCart?: boolean;
  href?: string;
}

const ProductCard = ({
  routeId,
  image,
  name,
  price,
  category,
  stock,
  href,
}: ProductCardProps) => {
  const location = useLocation();

  const currentPage = `${location.pathname}${location.search}`;

  const card = (
      <Card className="group h-full cursor-pointer overflow-hidden rounded-2xl border border-border/40 bg-card shadow-card transition-smooth hover:-translate-y-1 hover:shadow-glow">
        <div className="aspect-[4/5] shrink-0 overflow-hidden bg-muted">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-smooth duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.src = "/placeholder.svg";
            }}
          />
        </div>

        <CardContent className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                {category}
              </span>
            )}
            <StockBadge stock={stock} />
          </div>

          <h3 className="line-clamp-2 font-heading text-lg font-semibold tracking-tight text-foreground">
            {name}
          </h3>

          <div className="flex-1" />

          <div className="border-t border-border/30 pt-3">
            <p className="font-body text-xl font-bold text-foreground">
              {price}
            </p>
          </div>
        </CardContent>
      </Card>
  );

  if (!routeId) return card;
  return (
    <Link
      to={getProductPath(href ?? "/peixes", routeId, name)}
      state={{ from: currentPage }}
      className="block h-full"
    >
      {card}
    </Link>
  );
};

export default ProductCard;