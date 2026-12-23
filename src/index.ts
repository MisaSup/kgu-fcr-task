import App from './App';
import { initIpViewer } from './widgets/IpViewer/IpViewer';

const root = document.querySelector<HTMLDivElement>('#app');
if (!root) throw new Error('Не найден корневой элемент #app');
root.innerHTML = App();
initIpViewer(root);
