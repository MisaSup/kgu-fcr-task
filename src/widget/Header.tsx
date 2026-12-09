import { ActionIcon, Group } from "@mantine/core";
// import { Box, Menu } from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";
// import { IconMenu2, IconShoppingCart, IconShirt } from "@tabler/icons-react";
// import { Link } from "react-router";
import { Cart } from "../feature/cart";
import { useTheme } from "../shared/theme";
import classes from "./Header.module.css";

export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={classes.header}>
      <h2 className={classes.logo}>Marketplace</h2>
      <Group gap="sm">
        {/*
        <Box visibleFrom="sm">
          <Group gap="md">
            <Link className={classes.link} to="/">
              Товары
            </Link>
            <Link className={classes.link} to="/cart">
              Корзина
            </Link>
          </Group>
        </Box>

        <Box hiddenFrom="sm">
          <Menu position="bottom-end" withinPortal>
            <Menu.Target>
              <ActionIcon variant="default" size="lg" aria-label="Меню">
                <IconMenu2 size={18} />
              </ActionIcon>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item component={Link} to="/" leftSection={<IconShirt size={16} />}>
                Товары
              </Menu.Item>
              <Menu.Item
                component={Link}
                to="/cart"
                leftSection={<IconShoppingCart size={16} />}
              >
                Корзина
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Box>
        */}

        <ActionIcon
          variant="default"
          size="lg"
          aria-label="Переключить тему"
          onClick={toggleTheme}
        >
          {theme === "dark" ? <IconSun size={18} /> : <IconMoon size={18} />}
        </ActionIcon>
        <Cart />
      </Group>
    </header>
  );
}
