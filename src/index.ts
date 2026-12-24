
import "../public/styles.css";
import "./shared/ui/Spinner/Spinner.css";
import "./widgets/IpViewer/IpViewer.css";

import App from "./App.js";
import Spinner from "./shared/ui/Spinner/Spinner.js";
import getIpApi from "./entities/ip/api/getIpApi.js";

const setupIpViewer = (root: HTMLElement): void => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLDivElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async () => {
    button.disabled = true;

    result.classList.remove(
      "ip-viewer__result_error",
      "ip-viewer__result_success"
    );

    result.classList.add("ip-viewer__result_loading");
    result.innerHTML = Spinner();

    try {
      const ip = await getIpApi();

      result.classList.remove("ip-viewer__result_loading");
      result.classList.add("ip-viewer__result_success");
      result.textContent = `Ваш IP-адрес: ${ip}`;
    } catch (error) {
      result.classList.remove("ip-viewer__result_loading");
      result.classList.add("ip-viewer__result_error");

      result.textContent =
        error instanceof Error
          ? `Ошибка: ${error.message}`
          : "Произошла неизвестная ошибка";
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

window.addEventListener("DOMContentLoaded", render);
