
import Spinner from "../../shared/ui/Spinner/Spinner";
import type { Component } from "../../shared/lib/components/types";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import "./IpViewer.css";

const IpViewer: Component = () => {
  return `
    <section class="ip-viewer">
      <div class="ip-viewer__result" data-ip-result aria-live="polite">
        IP ещё не загружен
      </div>

      <button class="ip-viewer__button" type="button" data-ip-show>
        Показать мой IP
      </button>
    </section>
  `;
};

export const setupIpViewer = (root: HTMLElement): void => {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLDivElement>("[data-ip-result]");

  if (!button || !result) {
    return;
  }

  button.addEventListener("click", async () => {
    button.disabled = true;
    result.classList.remove("ip-viewer__result_error");
    result.innerHTML = Spinner();

    try {
      const ip = await getIpApi();
      result.textContent = `Ваш IP-адрес: ${ip}`;
    } catch {
      result.classList.add("ip-viewer__result_error");
      result.textContent =
        "Не удалось загрузить IP-адрес. Проверьте подключение к интернету и попробуйте ещё раз.";
    } finally {
      button.disabled = false;
    }
  });
};

export default IpViewer;
