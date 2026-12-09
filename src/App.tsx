import { ProductsList } from "./feature/products";
import { Header } from "./widget";
import CartProvider from "./feature/cart/model/CartProvider/CartProvider";
import classes from "./App.module.css";

function App() {
  return (
    <CartProvider>
      <Header />
      <main className={classes.main}>
        <ProductsList />
      </main>
    </CartProvider>
  );
}

export default App;
