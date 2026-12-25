import "../public/styles.css";
import App from "./App.ts";
import Spinner from "./shared/ui/Spinner/Spinner.ts";

interface IpifyResponse {
  ip: string;
}

const fetchPublicIp = async (): Promise<string> => {
  const response = await fetch("https://api.ipify.org?format=json");
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const data = (await response.json()) as IpifyResponse;
  return data.ip;
};

const setupIpViewer = (root: Element): void => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async () => {
    button.disabled = true;
    result.classList.remove("ip-viewer__result_error");
    result.innerHTML = Spinner();

    try {
      const ip = await fetchPublicIp();
      result.textContent = `Ваш IP: ${ip}`;
    } catch {
      result.classList.add("ip-viewer__result_error");
      result.textContent = "Ошибка: не удалось получить IP";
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
