import { App, initApp } from './App';

const app = document.querySelector('#app');
if (app) {
  app.innerHTML = App();
  initApp();
}