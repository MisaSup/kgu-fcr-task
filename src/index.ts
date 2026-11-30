
import "../public/styles.css";
import App from "./App";
import { setupIpViewer } from "./widgets/IpViewer/IpViewer";

const render = (): void => {
  const appRoot = document.querySelector<HTMLDivElement>("#app");

  if (!appRoot) {
    return;
  }

  appRoot.innerHTML = App();
  setupIpViewer(appRoot);
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", render);
} else {
  render();
}
