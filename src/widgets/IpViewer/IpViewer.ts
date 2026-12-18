import { getIpApi } from "../../entities/ip/api/getIpApi";
import type { Component } from "../../shared/lib/components/types";
import Spinner from "../../shared/ui/Spinner/Spinner";

const IpViewer: Component = () => `
  <section class="ip-viewer">
    <div class="ip-viewer__result" data-ip-result aria-live="polite">
      IP ещё не загружен
    </div>
    <button class="ip-viewer__button" type="button" data-ip-show>
      Показать мой IP
    </button>
  </section>
`;

export function setupIpViewer(root: HTMLElement): void {
  const button = root.querySelector<HTMLButtonElement>("[data-ip-show]");
  const result = root.querySelector<HTMLElement>("[data-ip-result]");
  if (!button || !result) return;

  button.addEventListener("click", async () => {
    button.disabled = true;
    result.classList.remove("ip-viewer__result_error");
    result.innerHTML = Spinner();

    try {
      result.textContent = await getIpApi();
    } catch {
      result.classList.add("ip-viewer__result_error");
      result.textContent = "Не удалось получить IP. Попробуйте ещё раз.";
    } finally {
      button.disabled = false;
    }
  });
}

export default IpViewer;
