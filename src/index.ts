import "../public/styles.css";
import App from "./App";
import Spinner from "./shared/ui/Spinner/Spinner";
import getIpApi from "./entities/ip/api/getIpApi";

const setupIpViewer = (root: HTMLElement): void => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLDivElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async (): Promise<void> => {
    result.classList.remove("ip-viewer__result_error");
    result.innerHTML = Spinner();

    button.setAttribute("disabled", "true");

    try {
      const ip = await getIpApi();
      result.textContent = ip;
    } catch (error) {
      result.classList.add("ip-viewer__result_error");
      result.textContent = "Ошибка: не удалось получить IP-адрес";
      console.error("Ошибка получения IP:", error);
    } finally {
      button.removeAttribute("disabled");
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

window.addEventListener("DOMContentLoaded", render);
