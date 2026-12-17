import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const appRoot = document.getElementById("app");

if (!appRoot) {
  throw new Error("Не найден элемент #app");
}

createRoot(appRoot).render(
  <StrictMode>
    <App />
  </StrictMode>
);
