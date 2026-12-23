import type { Component } from './shared/lib/components/types';
import IpViewer from './widgets/IpViewer/IpViewer';

const App: Component = () => `
  <main class="app">
    <h1>Мой IP</h1>
    <p>Узнайте свой публичный IP-адрес через сервис ipify.</p>
    ${IpViewer()}
  </main>
`;
export default App;
