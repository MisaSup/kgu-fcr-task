import { useCallback, useEffect, useMemo, useState, type FC, type PropsWithChildren } from "react";
import { productsSchema, type Product } from "../../../products/model/types";
import { CartContext } from "../useCart";

async function readCart(): Promise<Product[]> {
  const response = await fetch("/api/cart");

  if (!response.ok) {
    throw new Error(`Не удалось загрузить корзину: ${response.status}`);
  }

  return productsSchema.parse(await response.json());
}

const CartProvider: FC<PropsWithChildren> = ({ children }) => {
  const [cart, setCart] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    readCart()
      .then(setCart)
      .finally(() => setIsLoading(false));
  }, []);

  const add = useCallback(async (product: Product) => {
    const response = await fetch("/api/cart", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ productId: product.id }),
    });

    if (!response.ok) {
      throw new Error(`Не удалось добавить товар: ${response.status}`);
    }

    setCart(productsSchema.parse(await response.json()));
  }, []);

  const remove = useCallback(async (product: Product) => {
    const response = await fetch(`/api/cart/${product.id}`, { method: "DELETE" });

    if (!response.ok) {
      throw new Error(`Не удалось удалить товар: ${response.status}`);
    }

    setCart(productsSchema.parse(await response.json()));
  }, []);

  const value = useMemo(
    () => ({ cart, isLoading, add, remove }),
    [cart, isLoading, add, remove],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartProvider;
