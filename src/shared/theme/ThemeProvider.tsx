import { useCallback, useEffect, useMemo, useState, type FC, type PropsWithChildren } from "react";
import { useMantineColorScheme } from "@mantine/core";
import { ThemeContext, type Theme } from "./ThemeContext";

const STORAGE_KEY = "theme";

function readStoredTheme(): Theme {
  return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
}

export const ThemeProvider: FC<PropsWithChildren> = ({ children }) => {
  const { setColorScheme } = useMantineColorScheme();
  const [theme, setTheme] = useState<Theme>(readStoredTheme);

  useEffect(() => {
    setColorScheme(theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme, setColorScheme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
