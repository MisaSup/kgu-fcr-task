import "../public/styles.css";
import App from "./App";
import Spinner from "./shared/ui/Spinner/Spinner";
import { getIpApi } from "./entities/ip/api/getIpApi";

const setupIpViewer = (root: HTMLElement) => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async () => {
    button.disabled = true;
    result.classList.remove("ip-viewer__result_error");
    result.classList.add("ip-viewer__result_loading");
    result.innerHTML = Spinner({});

    try {
      const ip = await getIpApi();
      result.textContent = ip;
    } catch {
      result.textContent = "Не удалось получить IP-адрес. Попробуйте ещё раз.";
      result.classList.add("ip-viewer__result_error");
    } finally {
      result.classList.remove("ip-viewer__result_loading");
      button.disabled = false;
    }
  });
};

const render = () => {
  const appRoot = document.querySelector<HTMLElement>("#app");

  if (!appRoot) {
    return;
  }

  appRoot.innerHTML = App({});
  setupIpViewer(appRoot);
};

window.addEventListener("load", render);
