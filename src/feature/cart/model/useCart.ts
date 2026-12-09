import { createContext, useContext } from "react";
import type { Product } from "../../products";

export interface CartContextValue {
  cart: Product[];
  isLoading: boolean;
  add: (product: Product) => Promise<Product>;
  remove: (product: Product) => Promise<Product>;
}

export const CartContext = createContext<CartContextValue | null>(null);

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
};
