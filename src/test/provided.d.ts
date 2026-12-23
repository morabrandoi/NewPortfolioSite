// What vitest.browser.config.ts hands its tests through `provide` (read with `inject`), in
// both TypeScript projects: the config is Node's, the tests the browser app's.
import 'vitest';

declare module 'vitest' {
  export interface ProvidedContext {
    /** Whether the screenshot tests run on this platform, and if not, why. */
    screenshots: { run: boolean; platform: string; reason: string };
  }
}
