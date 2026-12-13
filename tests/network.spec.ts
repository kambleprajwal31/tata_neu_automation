import { expect, test } from '../fixtures';
import { isLocalBaseUrl } from '../constants/env';
import { ANALYTICS_URL_PATTERN } from '../constants/hosts';
import { TITLES } from '../constants/routes';

test.describe('Network resilience and failure detection', () => {
  // Service workers could answer requests without touching page.route, so they are blocked here.
  test.use({ serviceWorkers: 'block' });

  test(
    'HOME-NET-002 homepage stays usable when third-party analytics are blocked',
    {
      tag: ['@regression', '@desktop', '@production-safe', '@cross-browser'],
      annotation: { type: 'requirement', description: 'REQ-HOME-012' },
    },
    async ({ page, homePage, network }) => {
      let blockedRequests = 0;
      await network.step('Block third-party analytics and marketing requests', async () => {
        await page.route(ANALYTICS_URL_PATTERN, async (route) => {
          blockedRequests += 1;
          await route.abort();
        });
      });

      await network.step('Open the homepage', async () => {
        await homePage.open();
      });

      await network.step('Verify analytics were blocked, core content works and no first-party request failed', async () => {
        await expect.poll(() => blockedRequests).toBeGreaterThan(0);
        await expect(page).toHaveTitle(TITLES.home);
        await expect(homePage.header.loginLink).toBeVisible();
        await expect(homePage.sideNav.root).toBeVisible();
        expect(network.criticalFailures).toEqual([]);
      });
    },
  );

  // Proves the monitor can fail: without this a monitor that records nothing would still pass HOME-SMK-005.
  test(
    'HOME-NET-003 monitor reports a failed first-party image request',
    {
      tag: ['@regression', '@desktop', '@production-safe'],
      annotation: { type: 'requirement', description: 'REQ-HOME-012' },
    },
    async ({ page, homePage, network, baseURL }) => {
      // The local capture proxies images through /__h/<host>/... instead of the CDN host.
      const imagePattern = isLocalBaseUrl(baseURL) ? '**/__h/ik.imagekit.io/**' : 'https://ik.imagekit.io/**';
      await network.step('Fail every first-party CDN image request', async () => {
        await page.route(imagePattern, (route) => route.abort('failed'));
      });

      await network.step('Open the homepage', async () => {
        await homePage.open({ dismissNudge: false });
      });

      await network.step('Verify the failures are reported with URL, type, reason and step', async () => {
        await expect.poll(() => network.criticalFailures.length).toBeGreaterThan(0);
        const [first] = network.criticalFailures;
        expect(first?.url).toContain(isLocalBaseUrl(baseURL) ? '/__h/ik.imagekit.io/' : 'https://ik.imagekit.io/');
        expect(first?.url).not.toContain('?');
        expect(first?.resourceType).toBe('image');
        expect(first?.reason).toContain('ERR_FAILED');
        expect(first?.step).toBe('Open the homepage');
      });
    },
  );
});
