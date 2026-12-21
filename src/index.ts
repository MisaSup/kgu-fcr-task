import { App } from "./App";
import { initIpViewer } from "./widgets/IpViewer/IpViewer";

const root = document.querySelector<HTMLElement>("#app");

if (root) {
  root.innerHTML = App();
  initIpViewer(root);
}
