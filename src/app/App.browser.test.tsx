import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { page, userEvent } from '@vitest/browser/context';
import { afterEach, describe, expect, it } from 'vitest';
import { LAPTOP, PHONE, VIEWPORTS } from '../test/viewports.js';
import '../ui/kit.css';
import { App } from './App.js';

// What only a real browser can tell: the layout at a phone's and a laptop's width.

const box = (el: Element) => el.getBoundingClientRect();
const menuButton = () => screen.queryByRole('button', { name: 'Menu' });

async function show({ width, height }: { width: number; height: number }) {
  await page.viewport(width, height);
  render(<App />);
}

afterEach(cleanup);

describe.each(Object.entries(VIEWPORTS))('at %s width', (_name, { viewport }) => {
  it('never scrolls sideways', async () => {
    await show(viewport);
    expect(document.documentElement.scrollWidth).toBe(viewport.width);
  });
});

describe('on a phone', () => {
  it('keeps the nav behind the menu button until it is tapped', async () => {
    await show(PHONE.viewport);
    expect(screen.queryByRole('link', { name: 'Skills' })).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
    const link = await screen.findByRole('link', { name: 'Skills' });
    await userEvent.click(link);
    await waitFor(() => expect(screen.queryByRole('link', { name: 'Skills' })).toBeNull());
    expect(location.hash).toBe('#What-I-Do');
  });

  it('gives every link and button a 44px tap target', async () => {
    await show(PHONE.viewport);
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
    await screen.findByRole('link', { name: 'Skills' });
    for (const el of [...screen.getAllByRole('link'), ...screen.getAllByRole('button')]) {
      expect(box(el).height, el.textContent ?? '').toBeGreaterThanOrEqual(44);
    }
  });

  it('puts the hero’s words above the portrait', async () => {
    await show(PHONE.viewport);
    const words = box(screen.getByRole('heading', { level: 1 }));
    expect(words.bottom).toBeLessThan(box(screen.getByAltText('Brando Mora')).top);
  });
});

describe('on a laptop', () => {
  it('shows the nav in a row, with no menu button', async () => {
    await show(LAPTOP.viewport);
    expect(menuButton()).toBeNull();
    const tops = ['Work', 'Skills', 'Links', 'Resumé'].map(
      (name) => box(screen.getByRole('link', { name })).top
    );
    expect(new Set(tops).size).toBe(1);
  });

  it('puts the portrait to the left of the hero’s words', async () => {
    await show(LAPTOP.viewport);
    const words = box(screen.getByRole('heading', { level: 1 }));
    expect(box(screen.getByAltText('Brando Mora')).right).toBeLessThan(words.left);
  });
});
