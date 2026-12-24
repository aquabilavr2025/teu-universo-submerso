import { useEffect, useState } from "react";
import { stockLabel } from "@/lib/stock";
import { validateCheckout } from "@/lib/validateCheckout";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/contexts/cart-context";
import { ScrollArea } from "@/components/ui/scroll-area";
import { buildWhatsAppMessage } from "@/lib/cartPrices";
import { formatPriceCents } from "@/lib/prices";

const CartDrawer = () => {
  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    syncProducts,
    totalItems,
    totalCents,
    isOpen,
    setIsOpen,
  } = useCart();

  const whatsappNumber = "351938589917";

  const [checking, setChecking] = useState(false);
  const [checked, setChecked] = useState<{ signature: string; at: number; changed: boolean } | null>(null);
  const [failed, setFailed] = useState(false);
  const signature = JSON.stringify(items.map(({ id, quantity, priceCents, stock }) => [id, quantity, priceCents, stock]));
  const verified = !!checked && checked.signature === signature && Date.now() - checked.at < 60_000;
  useEffect(() => {
    if (!checked) return;
    const timer = window.setTimeout(() => setChecked(null), Math.max(0, checked.at + 60_000 - Date.now()));
    return () => window.clearTimeout(timer);
  }, [checked]);

  const openWhatsApp = (quote = false) => {
    const message = encodeURIComponent(buildWhatsAppMessage(quote
      ? items.map(item => ({ ...item, priceCents: null })) : items));
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank", "noopener,noreferrer");
  };

  const handleCheckout = async () => {
    if (verified && checked && Date.now() - checked.at < 60_000) {
      openWhatsApp(items.some(item => item.priceCents === null || item.stock !== 1));
      return;
    }
    setChecking(true);
    setFailed(false);
    setChecked(null);
    const original = JSON.stringify(items);
    try {
      const current = await validateCheckout(items);
      // A cart changed in another tab while validation was running must be checked again.
      const saved = localStorage.getItem("aquabila-cart");
      if (saved && JSON.stringify(JSON.parse(saved)) !== original) throw new Error("Cart changed");
      const changed = current.some((item, index) => item.priceCents !== items[index].priceCents ||
        (items[index].stock !== undefined && item.stock !== items[index].stock));
      syncProducts(current.map(item => ({ ...item, category: item.sheet ?? "" })));
      const nextSignature = JSON.stringify(current.map(({ id, quantity, priceCents, stock }) => [id, quantity, priceCents, stock]));
      setChecked({ signature: nextSignature, at: Date.now(), changed });
    } catch {
      setFailed(true);
    } finally {
      setChecking(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="right" className="flex flex-col p-0 w-full sm:max-w-md">
        <SheetHeader className="px-6 py-5 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-primary" />
            </div>
            <div>
              <SheetTitle className="font-heading text-xl">
                Carrinho
              </SheetTitle>
              <SheetDescription className="text-sm">
                {totalItems === 0
                  ? "O seu carrinho está vazio"
                  : `${totalItems} ${totalItems === 1 ? "item" : "itens"}`}
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 py-16 px-6">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
              <ShoppingCart className="w-10 h-10 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-center">
              Adicione produtos ao carrinho para começar a sua encomenda
            </p>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6 py-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-2 p-2 sm:gap-4 sm:p-3 bg-secondary/30 rounded-xl animate-fade-in"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 shrink-0 sm:w-20 sm:h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-foreground line-clamp-1">
                        {item.name}
                      </h4>
                      <p className="text-primary font-semibold mt-1">
                        {item.price}
                      </p>
                      {verified && <p className="text-sm text-muted-foreground">{stockLabel(item.stock)}</p>}
                      <div className="flex items-center gap-1 mt-2 sm:gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          aria-label={`Diminuir quantidade de ${item.name}`}
                          className="h-11 w-11 shrink-0 rounded-full"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-6 text-center font-medium">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          aria-label={`Aumentar quantidade de ${item.name}`}
                          className="h-11 w-11 shrink-0 rounded-full"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Remover ${item.name}`}
                          className="h-11 w-11 shrink-0 rounded-full ml-auto text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="border-t border-border/50 px-6 py-4 mt-auto">
              <div className="flex items-center justify-between mb-4">
                <span className="text-muted-foreground">Total</span>
                <span className="text-2xl font-bold text-foreground">
                  {totalCents === null ? "A confirmar" : formatPriceCents(totalCents)}
                </span>
              </div>
              {verified && (
                <p role="status" className="mb-3 text-sm text-muted-foreground">
                  {checked.changed ? "Os preços ou a disponibilidade foram atualizados. Confirma os dados antes de continuar."
                    : "Dados verificados. Confirma antes de continuar."}
                </p>
              )}
              {failed && (
                <div role="alert" className="mb-3 text-sm text-muted-foreground">
                  Não foi possível confirmar os preços e a disponibilidade. Tenta novamente ou pede um orçamento.
                  <Button variant="outline" className="mt-2 min-h-11 w-full" onClick={() => openWhatsApp(true)}>
                    Pedir orçamento via WhatsApp
                  </Button>
                </div>
              )}
              <Button
                disabled={checking}
                onClick={() => void handleCheckout()}
                className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white h-12 rounded-full text-base font-medium gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                {checking ? "A verificar preços..." : verified
                  ? (items.some(item => item.priceCents === null || item.stock !== 1) ? "Confirmar pedido de orçamento" : "Confirmar encomenda via WhatsApp")
                  : "Verificar encomenda"}
              </Button>
              <Button
                variant="ghost"
                onClick={clearCart}
                className="w-full text-muted-foreground hover:text-destructive mt-2"
              >
                Limpar Carrinho
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
