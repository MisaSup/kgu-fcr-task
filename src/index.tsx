import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

const app = document.querySelector("#app");
if (!app) throw new Error("Не найден элемент #app");

createRoot(app).render(
  <StrictMode>
    <App />
  </StrictMode>
);
