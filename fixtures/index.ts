import { test as base, expect } from '@playwright/test';
import { CategoryPage } from '../pages/category.page';
import { HomePage } from '../pages/home.page';
import { LocationPage } from '../pages/location.page';
import { LoginPage } from '../pages/login.page';
import { LoyaltyPage } from '../pages/loyalty.page';
import { NetworkMonitor } from '../utils/network-monitor';

interface Fixtures {
  categoryPage: CategoryPage;
  homePage: HomePage;
  locationPage: LocationPage;
  loginPage: LoginPage;
  loyaltyPage: LoyaltyPage;
  network: NetworkMonitor;
}

/**
 * Every test gets a fresh browser context (Playwright default), so cookies, storage and the
 * dismissed-nudge state never leak between tests and tests can run in parallel.
 */
export const test = base.extend<Fixtures>({
  categoryPage: async ({ page }, use) => {
    await use(new CategoryPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  locationPage: async ({ page }, use) => {
    await use(new LocationPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  loyaltyPage: async ({ page }, use) => {
    await use(new LoyaltyPage(page));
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


