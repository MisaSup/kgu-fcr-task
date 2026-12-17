import IpViewer from './widgets/IpViewer/IpViewer';
import type { Component } from './shared/lib/components/types';

const App: Component = () => {
    return `
    <main class="app">
      <h1 class="app__title">Мой IP</h1>
      <p class="app__lead">Нажмите кнопку — адрес загрузится с api.ipify.org.</p>
      ${IpViewer({})}
    </main>
    `;
};

export default App;
