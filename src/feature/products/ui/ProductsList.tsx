import { useEffect, useState, type FC } from "react";
import { productsSchema, type Product } from "../model/types";
import { ProductCard } from "./ProductCard";
import classes from "./ProductsList.module.css";
import { api } from "../../../shared/api";

export const ProductsList: FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    api
      .get("/products", productsSchema, controller.signal)
      .then(setProducts)
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Неизвестная ошибка");
      })
      .finally(() => setIsLoading(false));

    return () => controller.abort();
  }, []);

  if (isLoading) {
    return <p>Загрузка…</p>;
  }

  return (
    <>
      {error && <p role="alert">{error}</p>}

      <ul className={classes.grid}>
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </>
  );
};
