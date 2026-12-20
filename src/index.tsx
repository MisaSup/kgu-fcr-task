import { createRoot } from 'react-dom/client';
import App from './App.js';

const appRoot = document.getElementById('app');

if (!appRoot) {
    throw new Error('Root element #app not found');
}

createRoot(appRoot).render(<App />);
