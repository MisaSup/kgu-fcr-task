import "./IpViewer.css";
import type { Component } from "../../shared/lib/components/types";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import { getIpApi } from "../../entities/ip/api/getIpApi";

interface IpViewerProps {
  title?: string;
  buttonText?: string;
}

const STATE_CLASSES = [
  "ip-viewer__result--loading",
  "ip-viewer__result--success",
  "ip-viewer__result--error",
] as const;

export const IpViewer: Component<IpViewerProps> = ({
  title = "Узнать мой IP",
  buttonText = "Показать мой IP",
} = {}) => {
  return `
    <section class="ip-viewer">
      <h1 class="ip-viewer__title">${title}</h1>
      <p class="ip-viewer__subtitle">Нажмите на кнопку, чтобы получить текущий внешний IP-адрес</p>
      <button type="button" class="ip-viewer__button" data-role="fetch-ip">
        ${buttonText}
      </button>
      <div class="ip-viewer__result" data-role="ip-result" aria-live="polite">
        IP ещё не запрошен
      </div>
    </section>
  `;
};

export function initIpViewer(root: HTMLElement): void {
  const button = root.querySelector<HTMLButtonElement>('[data-role="fetch-ip"]');
  const resultBox = root.querySelector<HTMLDivElement>('[data-role="ip-result"]');

  if (!button || !resultBox) {
    return;
  }

  button.addEventListener("click", async () => {
    button.disabled = true;
    resultBox.classList.remove(...STATE_CLASSES);
    resultBox.classList.add("ip-viewer__result--loading");
    resultBox.innerHTML = Spinner({ label: "Получаем IP-адрес..." });

    try {
      const ip = await getIpApi();
      resultBox.classList.remove(...STATE_CLASSES);
      resultBox.classList.add("ip-viewer__result--success");
      resultBox.textContent = ip;
    } catch {
      resultBox.classList.remove(...STATE_CLASSES);
      resultBox.classList.add("ip-viewer__result--error");
      resultBox.textContent = "Не удалось получить IP-адрес. Проверьте подключение и попробуйте снова.";
    } finally {
      button.disabled = false;
    }
  });
}
