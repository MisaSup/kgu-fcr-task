import { App } from "./App";
import { bindIpViewer } from "./widgets/IpViewer/IpViewer";

const app = document.querySelector<HTMLElement>("#app");
if (!app) throw new Error("Не найден элемент #app");

app.innerHTML = App();
bindIpViewer(app);
