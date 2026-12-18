import { createRoot } from "react-dom/client";
import App from "./App";

const appRoot = document.querySelector<HTMLElement>("#app");

if (!appRoot) {
  throw new Error("Не найден корневой элемент приложения");
}

createRoot(appRoot).render(<App />);