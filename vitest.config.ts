import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Parallel agents share one machine: check-changed caps workers at 3 (VITEST_MAX_WORKERS).
// minWorkers must come down with it, or the pool refuses a min above the max.
const maxWorkers = process.env.VITEST_MAX_WORKERS
  ? Number(process.env.VITEST_MAX_WORKERS)
  : undefined;

// Tests sit beside their code as foo.test.ts(x) and run under jsdom. Anything that needs a
// real browser (layout, media queries, a screenshot) goes in a *.browser.test.ts(x), run by
// vitest.browser.config.ts, never here: jsdom quietly no-ops those, and a passing no-op is
// worse than no test.
export default defineConfig({
  plugins: [react()],
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    exclude: ['**/*.browser.test.{ts,tsx}', '**/node_modules/**'],
    environment: 'jsdom',
    setupFiles: ['src/test/dom.ts'],
    ...(maxWorkers ? { maxWorkers, minWorkers: 1 } : {}),
  },
});
