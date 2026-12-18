import "../public/styles.css";
import App from "./App";
import { setupIpViewer } from "./widgets/IpViewer/IpViewer";

const root = document.querySelector<HTMLElement>("#app");
if (root) {
  root.innerHTML = App();
  setupIpViewer(root);
}
