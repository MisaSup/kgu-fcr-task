import type { Component } from '../../shared/lib/components/types';
import { Spinner } from '../../shared/ui/Spinner/Spinner';
import { getIpApi } from '../../entities/ip/api/getIpApi';
import './IpViewer.css';

export const IpViewer: Component = ({ children }) =>
  `<output class="result">Адрес ещё не запрошен</output>
   <button type="button">${children}</button>`;

export function bindViewer(root: Element): void {
  const button = root.querySelector('button')!;
  const result = root.querySelector('output')!;
  button.addEventListener('click', async () => {
    button.disabled = true;
    result.classList.remove('error');
    result.innerHTML = Spinner();
    try {
      result.textContent = await getIpApi();
    } catch {
      result.classList.add('error');
      result.textContent = 'Не удалось получить IP. Попробуйте ещё раз.';
    } finally {
      button.disabled = false;
    }
  });
}
