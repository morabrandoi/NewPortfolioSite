import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from './App.js';

describe('the page', () => {
  it('has one h1, and a heading for each section', () => {
    render(<App />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const titles = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(titles).toEqual(["Where I've Been", 'What I Use', 'Let’s work together']);
  });

  // The Webflow page shipped a LinkedIn link of `https://@https://www.linkedin.com/…`, which
  // looks right on the page and goes nowhere.
  it('links only to sections that exist and to well-formed https addresses', () => {
    render(<App />);
    const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href') ?? '');
    expect(hrefs.length).toBeGreaterThan(8);
    for (const href of hrefs) {
      if (href === '#') continue;
      if (href.startsWith('#')) {
        expect(document.getElementById(href.slice(1)), href).not.toBeNull();
      } else {
        const url = new URL(href);
        expect(url.protocol, href).toBe('https:');
        expect(url.hostname, href).toMatch(/\.[a-z]+$/);
        expect(url.username + url.pathname, href).not.toContain('http');
      }
    }
  });

  it('opens links that leave the site in a new tab', () => {
    render(<App />);
    for (const link of screen.getAllByRole('link')) {
      const leaves = !link.getAttribute('href')?.startsWith('#');
      expect(link.getAttribute('target'), link.textContent ?? '').toBe(leaves ? '_blank' : null);
    }
  });
});
