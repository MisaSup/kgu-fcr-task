import type { Component } from "./shared/lib/components/types";
import { IpViewer } from "./widgets/IpViewer/IpViewer";

export const App: Component = () => `
  <main class="page">
    ${IpViewer({ title: "Мой IP" })}
  </main>
`;
