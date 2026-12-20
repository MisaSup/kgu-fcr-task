import { IpViewer } from "./widgets/IpViewer/IpViewer";
import type { Component } from "./shared/lib/components/types";
export const App: Component = () =>
  '<main class="app">' + IpViewer() + "</main>";
