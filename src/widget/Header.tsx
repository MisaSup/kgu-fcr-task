import { ActionIcon, Group } from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons-react";
import { Cart } from "../feature/cart";
import { useTheme } from "../shared/theme";
import classes from "./Header.module.css";

export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={classes.header}>
      <h2 className={classes.logo}>Marketplace</h2>
      <Group gap="sm">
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
