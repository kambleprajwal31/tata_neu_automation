import { expect, type Locator, type Page, type TestInfo } from '@playwright/test';
import type { LocatorCandidate, LocatorResolution } from '../types/index';

export async function resolveLocator(
  _page: Page,
  candidates: readonly LocatorCandidate[],
  options: { unique?: boolean; visible?: boolean; testInfo?: TestInfo; label: string },
): Promise<LocatorResolution> {
  const errors: string[] = [];
  for (const [index, candidate] of candidates.entries()) {
    const count = await candidate.locator.count();
    const uniqueOk = options.unique === false ? count > 0 : count === 1;
    const visibleOk = options.visible === false ? true : count === 1 && await candidate.locator.isVisible().catch(() => false);
    if (uniqueOk && visibleOk) {
      if (index > 0) {
        const message = `[self-heal] ${options.label}: primary failed, used fallback "${candidate.name}"`;
        console.warn(message);
        if (options.testInfo) await options.testInfo.attach('locator-fallback', { body: message, contentType: 'text/plain' });
      }
      return { used: candidate.name, locator: candidate.locator, fallbackUsed: index > 0 };
    }
    errors.push(`${candidate.name}: count=${count}`);
  }
  throw new Error(`[locator] ${options.label}: no reliable locator matched. Tried ${errors.join(' | ')}`);
}

export async function safeClick(locator: Locator): Promise<void> {
  await expect(locator).toBeVisible();
  await expect(locator).toBeEnabled();
  await locator.click();
}
