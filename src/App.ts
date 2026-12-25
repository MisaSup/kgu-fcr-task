import IpViewer from "./widgets/IpViewer/IpViewer.ts";

const App = (): string => {
  return `
    <main class="app">
      <h1 class="app__title">Мой IP</h1>
      ${IpViewer()}
    </main>
  `;
};

export default App;
