// The two sizes every check of something people see covers.

/** An iPhone-sized phone: touch, a mobile viewport, 3× pixels. */
export const PHONE = {
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
} as const;

/** A laptop. */
export const LAPTOP = {
  viewport: { width: 1280, height: 800 },
} as const;

/** Both, for a test that loops: `for (const [name, size] of Object.entries(VIEWPORTS))`. */
export const VIEWPORTS = { phone: PHONE, laptop: LAPTOP } as const;
