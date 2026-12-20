import { createRoot } from "react-dom/client";
import App from "./App";

const rootElement = document.getElementById("app");

if (!rootElement) {
  throw new Error("Корневой элемент #app не найден");
}

createRoot(rootElement).render(<App />);
