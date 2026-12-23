import { screen } from '@testing-library/react';
import { userEvent } from '@vitest/browser/context';
import { describe, it } from 'vitest';
import { LAPTOP, PHONE } from '../test/viewports.js';
import { expectScreenshot, renderPage, screenshots } from '../test/visual.js';
import { App } from './App.js';

// The whole page as a person sees it, at both sizes. Any visible change shows up here first.
if (screenshots.run) {
  describe('the page', () => {
    it('on a phone', async () => {
      await renderPage(<App />, PHONE.viewport);
      await expectScreenshot('page-phone');
    });

    it('on a phone, with the menu open', async () => {
      await renderPage(<App />, PHONE.viewport);
      await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
      await expectScreenshot('page-phone-menu');
    });

    it('on a laptop', async () => {
      await renderPage(<App />, LAPTOP.viewport);
      await expectScreenshot('page-laptop');
    });
  });
} else {
  // No baselines on this platform yet: skipped, with the reason where the skip shows.
  describe.skip('the page', () => {
    it(screenshots.reason, () => {});
  });
}
