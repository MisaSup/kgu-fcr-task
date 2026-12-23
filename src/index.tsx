import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const root = document.querySelector<HTMLDivElement>('#app');
if (!root) throw new Error('Не найден корневой элемент #app');
createRoot(root).render(<StrictMode><App /></StrictMode>);
