import { Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { stockLabel } from "@/lib/stock";

const StockBadge = ({ stock }: { stock: number | null | undefined }) => (
  <Badge
    variant="secondary"
    className={stock === 1 ? "bg-green-100 text-green-700" : stock === 0 ? "bg-amber-100 text-amber-700" : undefined}
  >
    <Package className="mr-1 h-3 w-3" />
    {stockLabel(stock)}
  </Badge>
);

export default StockBadge;
