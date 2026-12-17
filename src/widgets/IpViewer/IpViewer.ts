import './IpViewer.css';
import Spinner from '../../shared/ui/Spinner/Spinner';
import { getIpApi } from '../../entities/ip/api/getIpApi';
import type { Component } from '../../shared/lib/components/types';

const ERROR_CLASS = 'ip-viewer__result_error';
const ERROR_MESSAGE = 'Не удалось получить IP. Проверьте интернет и попробуйте ещё раз.';

const IpViewer: Component = () => {
    return `
    <section class="ip-viewer">
      <div class="ip-viewer__result" data-ip-result data-state="idle">
        IP ещё не загружен
      </div>
      <button class="ip-viewer__button" type="button" data-ip-show>
        Показать мой IP
      </button>
    </section>
    `;
};

/**
 * Навешивает обработчик на кнопку и управляет тремя состояниями интерфейса:
 * загрузка, успех и ошибка.
 */
export const mountIpViewer = (root: ParentNode): void => {
    const button = root.querySelector<HTMLButtonElement>('[data-ip-show]');
    const result = root.querySelector<HTMLElement>('[data-ip-result]');

    if (!button || !result) {
        throw new Error('IpViewer: не найдены кнопка или область результата');
    }

    button.addEventListener('click', async () => {
        button.disabled = true;
        result.classList.remove(ERROR_CLASS);
        result.dataset.state = 'loading';
        result.innerHTML = Spinner({});

        try {
            const ip = await getIpApi();

            result.dataset.state = 'success';
            result.textContent = ip;
        } catch (error) {
            console.error(error);

            result.dataset.state = 'error';
            result.classList.add(ERROR_CLASS);
            result.textContent = ERROR_MESSAGE;
        } finally {
            button.disabled = false;
        }
    });
};

export default IpViewer;
