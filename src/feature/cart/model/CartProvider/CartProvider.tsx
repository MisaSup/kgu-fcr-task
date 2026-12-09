import { useCallback, useEffect, useMemo, useState, type FC, type PropsWithChildren } from "react";
import { productsSchema, type Product } from "../../../products/model/types";
import { api } from "../../../../shared/api";
import { CartContext } from "../useCart";

const CartProvider: FC<PropsWithChildren> = ({ children }) => {
  const [cart, setCart] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .get("/cart", productsSchema)
      .then(setCart)
      .finally(() => setIsLoading(false));
  }, []);

  const add = useCallback(async (product: Product) => {
    setCart(await api.post("/cart", { productId: product.id }, productsSchema));
  }, []);

  const remove = useCallback(async (product: Product) => {
    setCart(await api.delete(`/cart/${product.id}`, productsSchema));
  }, []);

  const value = useMemo(
    () => ({ cart, isLoading, add, remove }),
    [cart, isLoading, add, remove],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
