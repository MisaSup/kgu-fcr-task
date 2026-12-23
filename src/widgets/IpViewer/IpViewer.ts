import type { Component } from '../../shared/lib/components/types';
import { getIpApi } from '../../entities/ip/api/getIpApi';
import Spinner from '../../shared/ui/Spinner/Spinner';
import './IpViewer.css';

const IpViewer: Component = () => `
  <section class="ip-viewer" aria-label="Загрузка IP-адреса">
    <div class="ip-viewer__result" data-ip-result aria-live="polite" aria-atomic="true">IP ещё не загружен</div>
    <button class="ip-viewer__button" type="button" data-ip-show>Показать мой IP</button>
  </section>
`;

export function initIpViewer(container: HTMLElement): void {
  const button = container.querySelector<HTMLButtonElement>('[data-ip-show]');
  const result = container.querySelector<HTMLDivElement>('[data-ip-result]');
  if (!button || !result) throw new Error('Не найдены элементы IpViewer');

  button.addEventListener('click', async () => {
    if (button.disabled) return;
    button.disabled = true;
    result.classList.remove('ip-viewer__result--error');
    result.setAttribute('aria-busy', 'true');
    result.innerHTML = Spinner();
    try {
      result.textContent = await getIpApi();
    } catch {
      result.classList.add('ip-viewer__result--error');
      result.textContent = 'Не удалось загрузить IP-адрес. Проверьте соединение и попробуйте ещё раз.';
    } finally {
      result.setAttribute('aria-busy', 'false');
      button.disabled = false;
    }
  });
}

export default IpViewer;
