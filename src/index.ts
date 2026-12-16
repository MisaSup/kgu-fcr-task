import "../public/styles.css";
import App from "./App";
import { getIpApi } from "./entities/ip/api/getIpApi";
import Spinner from "./shared/ui/Spinner/Spinner";

const ERROR_CLASS = "ip-viewer__result_error";

const setupIpViewer = (root: HTMLElement): void => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLDivElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async () => {
    button.disabled = true;
    result.classList.remove(ERROR_CLASS);
    result.innerHTML = Spinner();

    try {
      const ip = await getIpApi();
      result.classList.remove(ERROR_CLASS);
      result.textContent = ip;
    } catch {
      result.classList.add(ERROR_CLASS);
      result.textContent = "Не удалось загрузить IP-адрес. Попробуйте ещё раз.";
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

  appRoot.innerHTML = App();
  setupIpViewer(appRoot);
};

window.onload = render;
