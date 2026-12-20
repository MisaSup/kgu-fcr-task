import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import { createRoot } from "react-dom/client";
import { Game } from "./Game";
createRoot(document.getElementById("app")!).render(
  <MantineProvider>
    <Game />
  </MantineProvider>,
);
