import "../public/styles.css";
import { App } from "./App";
import { connectViewer } from "./widgets/IpViewer/IpViewer";
document.querySelector("#app")!.innerHTML = App();
connectViewer();
