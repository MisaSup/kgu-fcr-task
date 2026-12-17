import { App } from './App';
import { bindViewer } from './widgets/IpViewer/IpViewer';

const root = document.querySelector('#app')!;
root.innerHTML = App();
bindViewer(root);
