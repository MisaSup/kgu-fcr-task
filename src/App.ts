import type { Component } from "./shared/lib/components/types.js";
import IpViewer from "./widgets/IpViewer/IpViewer.js";

const App: Component = () => {
  return `
    <main class="app">
      <h1 class="app__title">Мой IP</h1>
      ${IpViewer({})}
    </main>
  `;
};

export default App;
