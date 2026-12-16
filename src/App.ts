import type { Component } from "./shared/lib/components/types";
import IpViewer from "./widgets/IpViewer/IpViewer";

interface AppProps {
  title?: string;
}

const App: Component<AppProps> = ({ title = "Мой IP" } = {}) => {
  return `
    <main class="app">
      <h1 class="app__title">${title}</h1>
      ${IpViewer()}
    </main>
  `;
};

export default App;
