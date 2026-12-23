import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './app/App.js';

// The browser's entry (index.html loads it; kit.css is linked there, not imported).
const root = document.getElementById('root');
if (!root) throw new Error('index.html has no #root');

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// A build ships the page already rendered, so React only attaches to it. In dev, #root is
// empty and React draws it.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
