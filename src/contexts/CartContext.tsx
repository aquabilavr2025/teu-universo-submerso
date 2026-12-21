import React, { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from "react";

import { migrateCartIds } from "@/lib/migrateCartIds";
import { cartTotalCents, restoreCartPrices } from "@/lib/cartPrices";
import { formatPriceCents } from "@/lib/prices";

export interface CartItem {
  id: string;
  name: string;
  price: string;
  priceCents: number | null;
  image: string;
  quantity: number;
}

type CatalogProduct = { id: string; name: string; category: string; priceCents: number | null };

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  syncProducts: (products: CatalogProduct[]) => void;
  totalItems: number;
  totalCents: number | null;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "aquabila-cart";

function refreshCart(previous: CartItem[], products: CatalogProduct[]): CartItem[] {
  const byId = new Map(products.map((product) => [product.id, product]));
  const migrated = migrateCartIds(previous, products);
  let changed = false;
  const refreshed = migrated.map((item) => {
    const product = byId.get(item.id);
    if (!product || product.priceCents === item.priceCents) return item;
    changed = true;
    return { ...item, priceCents: product.priceCents, price: formatPriceCents(product.priceCents) };
  });
  return changed ? refreshed : migrated;
}

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      return restoreCartPrices(JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? "[]"));
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);
  const catalog = useRef<CatalogProduct[] | null>(null);
  const receivedCart = useRef<string | null>(null);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== CART_STORAGE_KEY && event.key !== null) return;
      try {
        if (event.storageArea !== localStorage) return;
        // Read the latest value in case several changes arrived together.
        const saved = restoreCartPrices(JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? "[]"));
        const next = catalog.current ? refreshCart(saved, catalog.current) : saved;
        // Do not write a received cart back to other tabs with different catalog prices.
        receivedCart.current = JSON.stringify(next);
        setItems(next);
      } catch {
        // Ignore invalid data from another tab.
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    try {
      const serialized = JSON.stringify(items);
      if (receivedCart.current === serialized) {
        receivedCart.current = null;
        return;
      }
      receivedCart.current = null;
      localStorage.setItem(CART_STORAGE_KEY, serialized);
    } catch {
      // The cart remains usable in memory if browser storage is unavailable.
    }
  }, [items]);

  const addItem = (newItem: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === newItem.id);
      if (existing) {
        if (!Number.isSafeInteger(existing.quantity + 1)) return prev;
        return prev.map((item) =>
          item.id === newItem.id
            ? { ...item, price: newItem.price, priceCents: newItem.priceCents, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
    setIsOpen(true);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (!Number.isSafeInteger(quantity)) return;
    if (quantity < 1) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const syncProducts = useCallback((products: CatalogProduct[]) => {
    catalog.current = products;
    setItems((previous) => refreshCart(previous, products));
  }, []);

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalCents = cartTotalCents(items);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        syncProducts,
        totalItems,
        totalCents,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
