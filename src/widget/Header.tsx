import { Cart } from "../feature/cart";
import classes from "./Header.module.css";

export function Header() {
  return (
    <header className={classes.header}>
      <h2 className={classes.logo}>Marketplace</h2>
      <Cart />
    </header>
  );
}
