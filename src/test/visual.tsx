import type { ReactElement } from 'react';
import { cleanup, render } from '@testing-library/react';
import { commands, page } from '@vitest/browser/context';
import { inject } from 'vitest';
// The real stylesheet and fonts, so a screenshot is what a person would see.
import '../ui/kit.css';

// Screenshot testing, in real Chromium (vitest.browser.config.ts). Render a page at a
// size, then `await expectScreenshot('name')`: the page is photographed and compared with
// src/__screenshots__/<darwin|linux>/name.png, the set for the machine running it. Any
// visible change fails until it is accepted with `yarn test:browser --update`, after
// looking at the new PNG. A platform with no baselines skips (`screenshots.run` false).

declare module '@vitest/browser/context' {
  interface BrowserCommands {
    matchScreenshot: (
      actual: string,
      name: string
    ) => Promise<{ ok: boolean; written?: boolean; reason?: string }>;
  }
}

/** Whether this platform has baselines (or is recording them), and if not, why. */
export const screenshots = inject('screenshots');

// Animations and transitions off: a screenshot is of the settled page, never a frame half
// way through a fade.
const still = document.createElement('style');
still.textContent =
  '*, *::before, *::after { animation-duration: 0s !important; animation-delay: 0s !important; transition: none !important; caret-color: transparent !important; }';
document.head.appendChild(still);

const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

/**
 * Render `ui` as the whole page, `width` wide, with every picture loaded. The viewport is
 * then grown to the page's full height, since only what is on screen gets photographed.
 */
export async function renderPage(ui: ReactElement, { width }: { width: number }): Promise<void> {
  // Browser mode has no automatic cleanup between tests.
  cleanup();
  window.scrollTo(0, 0);
  await page.viewport(width, 800);
  render(ui);
  await document.fonts.ready;
  await nextFrame();
  await page.viewport(width, document.documentElement.scrollHeight);
  await Promise.all([...document.images].map(loaded));
  await nextFrame();
}

/** Resolves once a picture, lazy or not, is ready to paint. */
async function loaded(img: HTMLImageElement): Promise<void> {
  img.loading = 'eager';
  await img.decode();
}

/** Photograph the page and compare it with its baseline. */
export async function expectScreenshot(name: string): Promise<void> {
  await document.fonts.ready;
  await nextFrame();
  await nextFrame();
  const path = await page.screenshot({
    element: document.body,
    path: `__screenshots__/actual/${name}.png`,
    // @vitest/browser hands Playwright one second by default; a tall page on a busy
    // machine can need more. Playwright's own option, which the context types leave out.
    timeout: 30_000,
  } as Parameters<typeof page.screenshot>[0]);
  const result = await commands.matchScreenshot(path, name);
  if (!result.ok) {
    throw new Error(
      `Screenshot "${name}" changed (${result.reason ?? ''}). If the change is meant, look at ` +
        `the new picture and accept it with: yarn test:browser --update`
    );
  }
}
