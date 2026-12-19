import { App } from "./App";
import { initIpViewer } from "./widgets/IpViewer/IpViewer";

const root = document.querySelector<HTMLElement>("#app");
if (!root) throw new Error("App root not found");

root.innerHTML = App();
initIpViewer(root);
