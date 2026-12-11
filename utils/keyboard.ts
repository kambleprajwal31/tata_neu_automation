import type { Locator, Page } from '@playwright/test';

/**
 * Presses Tab until `target` owns focus. Returns the number of presses used, or -1 when the bound is
 * reached. The bound prevents an endless loop; callers must assert the result.
 */
export async function tabUntilFocused(page: Page, target: Locator, maxPresses: number): Promise<number> {
  for (let presses = 1; presses <= maxPresses; presses += 1) {
    await page.keyboard.press('Tab');
    if (await target.evaluate((node) => node === document.activeElement)) {
      return presses;
    }
  }
  return -1;
}
