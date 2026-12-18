import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.querySelector<HTMLElement>('#app');

if (!rootElement) {
    throw new Error('Корневой элемент #app не найден');
}

createRoot(rootElement).render(<App />);
