import { getIpApi } from '../../entities/ip/api/getIpApi';
import { Spinner } from '../../shared/ui/Spinner/Spinner';
import './IpViewer.css';

export function IpViewer(): string {
  return `
    <div class="ip-viewer">
      <button id="get-ip-btn">Показать мой IP</button>
      <div id="result"></div>
    </div>
  `;
}

export function initIpViewer(): void {
  const button = document.querySelector<HTMLButtonElement>('#get-ip-btn');
  const result = document.querySelector<HTMLDivElement>('#result');

  if (!button || !result) return;

  button.addEventListener('click', async () => {
    result.innerHTML = Spinner();
    result.classList.add('loading');
    result.classList.remove('success', 'error');

    try {
      const ip = await getIpApi();
      result.textContent = ip;
      result.classList.remove('loading');
      result.classList.add('success');
    } catch (error) {
      result.textContent = 'Ошибка: не удалось загрузить IP';
      result.classList.remove('loading');
      result.classList.add('error');
    }
  });
}