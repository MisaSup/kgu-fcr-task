import { IpViewer, initIpViewer } from './widgets/IpViewer/IpViewer';

export function App(): string {
  return `
    <main>
      <h1>Мой IP</h1>
      ${IpViewer()}
    </main>
  `;
}

export function initApp(): void {
  initIpViewer();
}