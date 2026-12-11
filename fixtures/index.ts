import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LocationPage } from '../pages/location.page';
import { NetworkMonitor } from '../utils/network-monitor';

interface Fixtures {
  homePage: HomePage;
  locationPage: LocationPage;
  network: NetworkMonitor;
}

/**
 * Every test gets a fresh browser context (Playwright default), so cookies, storage and the
 * dismissed-nudge state never leak between tests and tests can run in parallel.
 */
export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  locationPage: async ({ page }, use) => {
    await use(new LocationPage(page));
  },
  // auto: diagnostics are attached for every test, including ones that never reference `network`.
  network: [
    async ({ context, baseURL }, use, testInfo) => {
      const extraHosts = baseURL === undefined ? [] : [new URL(baseURL).host];
      const monitor = new NetworkMonitor(context, extraHosts);
      try {
        await use(monitor);
      } finally {
        try {
          await monitor.attachReport(testInfo);
        } finally {
          monitor.dispose();
        }
      }
    },
    { auto: true },
  ],
});

export { expect };
