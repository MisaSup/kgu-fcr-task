import '../public/styles.css';
import App from './App';
import { mountIpViewer } from './widgets/IpViewer/IpViewer';

const render = (): void => {
    const appRoot = document.querySelector<HTMLElement>('#app');

    if (!appRoot) {
        throw new Error('Корневой элемент #app не найден');
    }

    appRoot.innerHTML = App({});
    mountIpViewer(appRoot);
};

window.addEventListener('DOMContentLoaded', render);
