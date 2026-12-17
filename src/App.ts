import { IpViewer } from './widgets/IpViewer/IpViewer';

export function App(): string {
  return `<main><h1>Мой IP</h1>
    <p>Узнайте, какой адрес видят сайты при вашем подключении.</p>
    ${IpViewer({ children: 'Показать мой IP' })}</main>`;
}
