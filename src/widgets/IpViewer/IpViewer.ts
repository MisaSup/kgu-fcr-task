import { getIpApi } from "../../entities/ip/api/getIpApi";
import type { Component } from "../../shared/lib/components/types";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import "./IpViewer.css";

interface IpViewerProps {
  title?: string;
}

export const IpViewer: Component<IpViewerProps> = (props = {}) => `
  <section class="ip-viewer" aria-labelledby="ip-title">
    <p class="ip-viewer__label">IPIFY API</p>
    <h1 id="ip-title">${props.title ?? "Мой IP"}</h1>
    <p class="ip-viewer__description">Узнайте свой публичный IP-адрес.</p>
    <button class="ip-viewer__button" type="button">Показать мой IP</button>
    <div class="ip-viewer__result" role="status" aria-live="polite">
      Нажмите кнопку, чтобы узнать IP
    </div>
  </section>
`;

export function initIpViewer(root: HTMLElement): void {
  const button = root.querySelector<HTMLButtonElement>(".ip-viewer__button");
  const result = root.querySelector<HTMLDivElement>(".ip-viewer__result");
  if (!button || !result) {
    throw new Error("IpViewer elements not found");
  }

  async function loadIp(): Promise<void> {
    if (!button || !result || button.disabled) return;

    button.disabled = true;
    result.classList.remove("is-success", "is-error");
    result.classList.add("is-loading");
    result.innerHTML = Spinner();
    result.setAttribute("aria-busy", "true");

    try {
      const ip = await getIpApi();
      result.textContent = ip;
      result.classList.add("is-success");
    } catch {
      result.textContent = "Не удалось получить IP. Проверьте интернет и попробуйте снова.";
      result.classList.add("is-error");
    } finally {
      result.classList.remove("is-loading");
      result.setAttribute("aria-busy", "false");
      button.disabled = false;
    }
  }

  button.addEventListener("click", () => { void loadIp(); });
}
