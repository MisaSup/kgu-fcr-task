import { getIpApi } from "../../entities/ip/api/getIpApi";
import type { Component } from "../../shared/lib/components/types";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import "./IpViewer.css";

type IpViewerProps = { title: string };

export const IpViewer: Component<IpViewerProps> = ({ title, children }) => `
  <section class="viewer" aria-labelledby="title">
    <header class="heading">
      <h1 id="title">${title}</h1>
      <svg viewBox="0 0 128 110" fill="none" aria-hidden="true" width="128" height="110">
        <g transform="rotate(20 64 55)" stroke="#2958db" stroke-width="2.5">
          <circle cx="64" cy="55" r="42" fill="#dbe8ff" />
          <ellipse cx="64" cy="55" rx="21" ry="42" />
          <path d="M22 55h84M64 13v84M28 33q36 14 72 0M28 77q36-14 72 0" />
        </g>
        <path d="M22 55C-20 105 145 42 116 24l-11-1" stroke="#173585" stroke-width="3" stroke-linecap="round" />
        <circle cx="93" cy="56" r="7" fill="#8df1ca" stroke="#173585" stroke-width="2.5" />
        <path d="M15 20h12M21 14v12m84 59h10m-5-5v10" stroke="#2958db" stroke-width="3" stroke-linecap="round" />
      </svg>
    </header>
    <p class="intro">${children ?? ""}</p>
    <output class="result" data-ip-result aria-live="polite">Адрес ещё не получен</output>
    <button class="show" type="button" data-ip-show>Показать мой IP</button>
    <p class="note">Запрос к ipify отправляется только по нажатию кнопки.</p>
  </section>
`;

export function bindIpViewer(container: HTMLElement): void {
  const button = container.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = container.querySelector<HTMLOutputElement>("[data-ip-result]");
  if (!button || !result) throw new Error("Не найдены элементы виджета IP");

  button.addEventListener("click", async (): Promise<void> => {
    button.disabled = true;
    result.classList.remove("success", "error");
    result.innerHTML = Spinner();

    try {
      result.textContent = await getIpApi();
      result.classList.add("success");
      button.textContent = "Обновить IP";
    } catch {
      result.textContent = "Не удалось получить IP. Проверьте подключение и повторите попытку.";
      result.classList.add("error");
      button.textContent = "Повторить запрос";
    } finally {
      button.disabled = false;
    }
  });
}
