import "../public/styles.css";
import App from "./App.js";
import Spinner from "./shared/ui/Spinner/Spinner.js";
import { getIpApi } from "./entities/ip/api/getIpApi.js";

const setupIpViewer = (root: Element): void => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async () => {
    result.classList.remove("ip-viewer__result_error");
    result.innerHTML = Spinner({});
    button.disabled = true;

    try {
      const ip = await getIpApi();
      result.textContent = ip;
    } catch {
      result.classList.add("ip-viewer__result_error");
      result.textContent = "Не удалось получить IP-адрес. Проверьте подключение к сети.";
    } finally {
      button.disabled = false;
    }
  });
};

const render = (): void => {
  const appRoot = document.querySelector<HTMLElement>("#app");

  if (!appRoot) {
    return;
  }

  appRoot.innerHTML = App({});
  setupIpViewer(appRoot);
};

window.onload = render;
