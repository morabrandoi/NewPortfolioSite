// Setup for the jsdom tests (vitest.config.ts). jsdom has no layout and no media queries, so
// a test of how something LOOKS (a 44px tap target, the phone's menu button) is a
// *.browser.test.tsx in real Chromium instead.
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(cleanup);
