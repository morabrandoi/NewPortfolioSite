import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { SiteHeader } from './SiteHeader.js';

// What opens and closes the menu. That it shows only below 992px is CSS, checked in
// App.browser.test.tsx.
describe('the menu', () => {
  const button = () => screen.getByRole('button', { name: 'Menu' });
  const isOpen = () => button().getAttribute('aria-expanded') === 'true';

  beforeEach(() => {
    render(
      <>
        <SiteHeader />
        <p>The page</p>
      </>
    );
    expect(isOpen()).toBe(false);
    fireEvent.click(button());
    expect(isOpen()).toBe(true);
  });

  it('closes from its button', () => {
    fireEvent.click(button());
    expect(isOpen()).toBe(false);
  });

  it('closes when a link is followed', () => {
    fireEvent.click(screen.getByText('Skills'));
    expect(isOpen()).toBe(false);
  });

  it('closes on Escape', () => {
    fireEvent.keyDown(document.body, { key: 'Escape' });
    expect(isOpen()).toBe(false);
  });

  it('closes on a press outside it, but not inside', () => {
    fireEvent.pointerDown(screen.getByRole('navigation', { hidden: true }));
    expect(isOpen()).toBe(true);
    fireEvent.pointerDown(screen.getByText('The page'));
    expect(isOpen()).toBe(false);
  });
});
