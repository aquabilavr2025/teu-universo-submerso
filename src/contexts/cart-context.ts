import { createContext, useContext } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: string;
  priceCents: number | null;
  image: string;
  quantity: number;
  sheet?: string;
  stock?: number | null;
}

export type CatalogProduct = { id: string; name: string; category: string; priceCents: number | null; stock?: number | null; sheet?: string };

export interface CartContextType {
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

export const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
