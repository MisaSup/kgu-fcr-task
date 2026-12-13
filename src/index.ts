
import "../public/styles.css";
import App from "./App";
import { getIpApi } from "./entities/ip/api/getIpApi";
import Spinner from "./shared/ui/Spinner/Spinner";

const setupIpViewer = (root: Element): void => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async (): Promise<void> => {
    button.disabled = true;
    result.classList.remove("ip-viewer__result_error");
    result.innerHTML = Spinner();

    try {
      const ip = await getIpApi();
      result.textContent = ip;
    } catch (error: unknown) {
      result.classList.add("ip-viewer__result_error");
      result.textContent =
        error instanceof Error
          ? `Ошибка загрузки IP: ${error.message}`
          : "Не удалось загрузить IP. Попробуйте позже.";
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

window.addEventListener("load", render);
