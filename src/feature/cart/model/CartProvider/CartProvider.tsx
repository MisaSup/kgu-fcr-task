import { useCallback, useEffect, useMemo, useState, type FC, type PropsWithChildren } from "react";
import { productSchema, productsSchema, type Product } from "../../../products/model/types";
import { api } from "../../../../shared/api";
import { CartContext } from "../useCart";

const CartProvider: FC<PropsWithChildren> = ({ children }) => {
  const [cart, setCart] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getCart = useCallback(() => api.get("/cart", productsSchema), []);

  useEffect(() => {
    getCart()
      .then(setCart)
      .finally(() => setIsLoading(false));
  }, [getCart]);

  const add = useCallback(
    async (product: Product) => {
      const created = await api.post("/cart", { productId: product.id }, productSchema);
      setCart(await getCart());
      return created;
    },
    [getCart],
  );

  const remove = useCallback(
    async (product: Product) => {
      await api.delete(`/cart/${product.id}`);
      setCart(await getCart());
      return product;
    },
    [getCart],
  );

  const value = useMemo(
    () => ({ cart, isLoading, add, remove }),
    [cart, isLoading, add, remove],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
