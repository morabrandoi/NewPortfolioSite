import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import type { ProvidedContext } from 'vitest';
import { defineConfig } from 'vitest/config';
import type { BrowserCommand } from 'vitest/node';

// The tests that need a REAL browser, run in Playwright's Chromium (Vitest browser mode):
//
//   *.browser.test.ts(x)         layout, media queries, anything jsdom can't do
//                                (src/app/App.browser.test.tsx)
//   *.visual.browser.test.tsx    SCREENSHOT tests: rendered in Chromium, compared pixel by
//                                pixel with a baseline in src/__screenshots__/<platform>/
//                                (src/test/visual.tsx is the harness)
//
//   yarn test:browser             run them
//   yarn test:browser --update    record the current look as this platform's baselines
//
// One-time on a machine: `yarn playwright install chromium`. Part of `yarn check:all`, and
// of `yarn check:changed` when src/ui/ or src/app/ changes.
//
// One baseline set per platform: macOS (CoreText) and Linux (FreeType) draw text
// differently, so each is compared only with itself. A platform with no baselines yet (a
// fresh Linux CI runner) SKIPS the screenshot tests with a message saying how to record
// them, rather than failing or passing on pictures it wrote itself. A platform that has
// baselines fails on a missing one.

const ROOT = dirname(fileURLToPath(import.meta.url));
const PLATFORM = process.platform === 'darwin' ? 'darwin' : 'linux';
const BASELINE_DIR = join(ROOT, 'src/__screenshots__', PLATFORM);
const SHOWN_DIR = `src/__screenshots__/${PLATFORM}`;
// A few pixels of anti-aliasing noise are tolerated; a real change is thousands.
const MAX_DIFF_RATIO = 0.001;

const UPDATING = process.argv.includes('--update') || process.argv.includes('-u');
const HAS_BASELINES =
  existsSync(BASELINE_DIR) && readdirSync(BASELINE_DIR).some((f) => /(?<!\.diff)\.png$/.test(f));

// Handed to the tests (src/test/provided.d.ts types it; visual.tsx reads it).
const screenshots: ProvidedContext['screenshots'] = {
  run: HAS_BASELINES || UPDATING,
  platform: PLATFORM,
  reason: `no ${PLATFORM} screenshot baselines in ${SHOWN_DIR}/. Record them on ${PLATFORM} with: yarn test:browser --update (then look at each PNG before committing)`,
};
// Said once per run (Vitest loads this file more than once).
if (!screenshots.run && !process.env.UI_SCREENSHOTS_WARNED) {
  process.env.UI_SCREENSHOTS_WARNED = '1';
  console.warn(`[screenshots] skipped: ${screenshots.reason}`);
}

/**
 * Compare a screenshot the browser just took with its baseline. With --update, the
 * screenshot becomes the baseline. On a mismatch the difference is drawn beside the
 * baseline as <name>.diff.png (gitignored).
 */
const matchScreenshot: BrowserCommand<[actual: string, name: string]> = (ctx, actual, name) => {
  const actualPath = isAbsolute(actual)
    ? actual
    : resolve(ctx.testPath ? dirname(ctx.testPath) : ROOT, actual);
  const baselinePath = join(BASELINE_DIR, `${name}.png`);
  const shown = `${SHOWN_DIR}/${name}.png`;
  if (UPDATING) {
    mkdirSync(BASELINE_DIR, { recursive: true });
    copyFileSync(actualPath, baselinePath);
    return { ok: true, written: true };
  }
  if (!existsSync(baselinePath)) {
    return { ok: false, reason: `no baseline ${shown}; record it with yarn test:browser --update` };
  }
  const a = PNG.sync.read(readFileSync(actualPath));
  const b = PNG.sync.read(readFileSync(baselinePath));
  if (a.width !== b.width || a.height !== b.height) {
    return { ok: false, reason: `${shown}: size ${b.width}x${b.height} -> ${a.width}x${a.height}` };
  }
  const diff = new PNG({ width: a.width, height: a.height });
  const changed = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 });
  const diffPath = join(BASELINE_DIR, `${name}.diff.png`);
  if (changed / (a.width * a.height) > MAX_DIFF_RATIO) {
    writeFileSync(diffPath, PNG.sync.write(diff));
    return { ok: false, reason: `${changed} pixels differ; see ${SHOWN_DIR}/${name}.diff.png` };
  }
  rmSync(diffPath, { force: true });
  return { ok: true, written: false };
};

export default defineConfig({
  plugins: [react()],
  // Found only once a test imports them, which made Vite re-bundle and reload mid-run.
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-dom/client', '@testing-library/react'],
  },
  test: {
    include: ['src/**/*.browser.test.{ts,tsx}'],
    provide: { screenshots },
    browser: {
      enabled: true,
      provider: 'playwright',
      name: 'chromium',
      headless: true,
      screenshotFailures: false,
      viewport: { width: 1280, height: 800 },
      commands: { matchScreenshot },
      // Everything a screenshot depends on that the machine would otherwise choose, fixed,
      // so two machines of one platform agree to the pixel.
      providerOptions: {
        launch: {
          args: [
            // Colours in sRGB, not the display's profile.
            '--force-color-profile=srgb',
            // Grayscale text antialiasing, never LCD subpixel colour.
            '--disable-lcd-text',
            // No CPU-specific Skia paths: the same raster on any CPU of a kind.
            '--disable-skia-runtime-opts',
            // Linux: unhinted glyphs, as CoreText draws them on a Mac.
            ...(process.platform === 'linux' ? ['--font-render-hinting=none'] : []),
          ],
        },
        context: { deviceScaleFactor: 1, locale: 'en-US', timezoneId: 'UTC' },
      },
    },
  },
});
