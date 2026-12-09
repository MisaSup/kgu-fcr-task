import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "./index.css";
import App from "./App.tsx";
import { ThemeProvider } from "./shared/theme";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider>
      <ThemeProvider>
        <Notifications position="top-right" />
        <App />
      </ThemeProvider>
    </MantineProvider>
  </StrictMode>,
);
