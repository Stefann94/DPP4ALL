import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/fonts.css';
import './styles/app.css';
import App from './App';

const root = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;

// Prerendered pages (see scripts/prerender.mjs) arrive as full HTML: attach to it instead of re-rendering.
// Let the browser paint the static HTML first, then attach React in the next task.
if (root.dataset.prerendered === location.pathname) requestAnimationFrame(() => setTimeout(() => hydrateRoot(root, app), 0));
else { root.textContent = ''; createRoot(root).render(app); }
