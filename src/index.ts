import "../public/styles.css";
import App from "./App";
import { getIpApi } from "./entities/ip/api/getIpApi";
import Spinner from "./shared/ui/Spinner/Spinner";

const setupIpViewer = (root: HTMLElement): void => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLDivElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async () => {
    button.disabled = true;

    // Сбрасываем прошлое состояние ошибки, показываем спиннер.
    result.classList.remove("ip-viewer__result_error");
    result.innerHTML = Spinner();

    try {
      const ip = await getIpApi();

      result.textContent = ip;
    } catch {
      result.classList.add("ip-viewer__result_error");
      result.textContent = "Не удалось получить IP. Проверьте подключение и попробуйте ещё раз.";
    } finally {
      button.disabled = false;
    }
  });
};

const render = (): void => {
  const appRoot = document.querySelector<HTMLDivElement>("#app");

  if (!appRoot) {
    return;
  }

  appRoot.innerHTML = App();
  setupIpViewer(appRoot);
};

window.onload = render;