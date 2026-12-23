import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './app/App.js';

/** The page as HTML. scripts/prerender.mjs calls it once, at build time. */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
