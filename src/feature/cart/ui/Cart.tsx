import { Badge, Menu } from "@mantine/core";
import { Fragment } from "react";
import CartItem from "./CartItem";
import { useCart } from "../model/useCart";

export function Cart() {
  const { cart } = useCart();
  const hasCartItems = Boolean(cart.length);
  return (
    <Menu>
      <Menu.Target>
        <Badge size="lg" variant="light">
          Корзина: {cart.length}
        </Badge>
      </Menu.Target>
      <Menu.Dropdown>
        {!hasCartItems && <Menu.Label>В корзине пока пусто</Menu.Label>}
        {hasCartItems &&
          cart.map((item) => (
            <Fragment key={item.id}>
              <Menu.Divider />
              <CartItem product={item} />
            </Fragment>
          ))}
      </Menu.Dropdown>
    </Menu>
  );
}
