import { preloadProduct } from "@/lib/preload";
import StockBadge from "@/components/ui/StockBadge";
import { Card, CardContent } from "@/components/ui/card";
import { Link, useLocation } from "react-router-dom";
import { getProductPath } from "@/lib/productRoute";

interface ProductCardProps {
  routeId: string;
  image: string;
  name: string;
  price: string;
  stock?: number | null;
  href: string;
}

const ProductCard = ({
  routeId,
  image,
  name,
  price,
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
      to={getProductPath(href, routeId, name)}
      onPointerEnter={() => preloadProduct(image)}
      onTouchStart={() => preloadProduct(image)}
      onFocus={() => preloadProduct(image)}
      state={{ from: currentPage }}
      className="block h-full"
    >
      {card}
    </Link>
  );
};

export default ProductCard;