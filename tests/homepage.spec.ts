import { expect, test } from '../fixtures';
import { ROUTES } from '../constants/routes';
import { FOOTER_EXTERNAL_LINKS, FOOTER_GROUPS, FOOTER_LEGAL_LINKS, FOOTER_LINK_TOTAL, HERO_CARDS, SIDE_NAV_ITEMS } from '../test-data/home';
import { expectSameOriginLanding } from '../utils/landing';
import { hrefPattern, urlPattern } from '../utils/url-patterns';

const REGRESSION_TAGS = ['@regression', '@desktop', '@production-safe'];

test.describe('Desktop side navigation', () => {
  test(
    'HOME-NAV-001 side navigation exposes every expected item and no bottom navigation',
    {
      tag: [...REGRESSION_TAGS, '@cross-browser'],
      annotation: { type: 'requirement', description: 'REQ-HOME-005' },
    },
    async ({ homePage, network }) => {
      await network.step('Open the homepage', async () => {
        await homePage.open();
      });

      await network.step('Verify the side navigation items and their targets', async () => {
        await expect(homePage.sideNav.root).toBeVisible();
        await expect(homePage.sideNav.root.getByRole('link')).toHaveCount(SIDE_NAV_ITEMS.length);
        for (const item of SIDE_NAV_ITEMS) {
          await expect(homePage.sideNav.item(item.name)).toBeVisible();
          await expect(homePage.sideNav.item(item.name)).toHaveAttribute('href', hrefPattern(item.path, item.query));
        }
      });

      await network.step('Verify the mobile bottom navigation is not shown on desktop', async () => {
        await expect(homePage.sideNav.bottomNavigation).toBeHidden();
      });
    },
  );

  for (const item of SIDE_NAV_ITEMS.filter((entry) => entry.path !== ROUTES.home)) {
    test(
      `HOME-NAV-002 side navigation "${item.name}" opens ${item.path}`,
      {
        tag: [...REGRESSION_TAGS, ...(item.name === 'Offers' ? ['@cross-browser'] : [])],
        annotation: { type: 'requirement', description: 'REQ-HOME-005' },
      },
      async ({ page, homePage, network, baseURL }) => {
        await network.step('Open the homepage', async () => {
          await homePage.open();
        });

        await network.step(`Select ${item.name}`, async () => {
          await homePage.sideNav.item(item.name).click();
          await expect(page).toHaveURL(urlPattern(item.path, item.query));
          await expectSameOriginLanding(page, baseURL);
        });

        await network.step('Verify no critical first-party failure', async () => {
          expect(network.criticalFailures).toEqual([]);
        });
      },
    );
  }

  test(
    'HOME-NAV-003 side navigation Home returns to the homepage',
    {
      tag: REGRESSION_TAGS,
      annotation: { type: 'requirement', description: 'REQ-HOME-005' },
    },
    async ({ page, homePage, network, baseURL }) => {
      await network.step('Open the homepage and leave it through More', async () => {
        await homePage.open();
        await homePage.sideNav.item('More').click();
        await expect(page).toHaveURL(urlPattern('/categories'));
        await expectSameOriginLanding(page, baseURL);
      });

      await network.step('Return through the side navigation Home item', async () => {
        await homePage.sideNav.item('Home').click();
        await expect(page).toHaveURL(urlPattern(ROUTES.home));
        await expect(homePage.heading).toBeVisible();
      });
    },
  );
});

test.describe('Homepage category cards', () => {
  test(
    'HOME-CAT-001 every baseline hero card is present with its destination',
    {
      tag: [...REGRESSION_TAGS, '@cross-browser'],
      annotation: { type: 'requirement', description: 'REQ-HOME-007' },
    },
    async ({ homePage, network }) => {
      await network.step('Open the homepage', async () => {
        await homePage.open();
      });

      await network.step('Verify each baseline card and its link target', async () => {
        for (const card of HERO_CARDS) {
          await expect(homePage.heroCard(card.name)).toBeVisible();
          await expect(homePage.heroCard(card.name)).toHaveAttribute('href', hrefPattern(card.path, card.query));
        }
      });
    },
  );

  for (const card of HERO_CARDS) {
    test(
      `HOME-CAT-002 hero card "${card.name}" opens ${card.path}`,
      {
        tag: REGRESSION_TAGS,
        annotation: { type: 'requirement', description: 'REQ-HOME-007' },
      },
      async ({ page, homePage, network, baseURL }) => {
        await network.step('Open the homepage', async () => {
          await homePage.open();
        });

        await network.step(`Select the ${card.name} card`, async () => {
          await homePage.heroCard(card.name).click();
          await expect(page).toHaveURL(urlPattern(card.path, card.query));
          await expectSameOriginLanding(page, baseURL);
        });
      },
    );
  }
});

test.describe('Homepage footer', () => {
  test(
    'HOME-FTR-001 footer shows every baseline link group, link and copyright',
    {
      tag: [...REGRESSION_TAGS, '@cross-browser'],
      annotation: { type: 'requirement', description: 'REQ-HOME-009' },
    },
    async ({ homePage, network }) => {
      await network.step('Open the homepage and scroll to the footer', async () => {
        await homePage.open();
        await homePage.footer.root.scrollIntoViewIfNeeded();
        await expect(homePage.footer.root).toBeVisible();
      });

      await network.step('Verify the internal link groups', async () => {
        for (const group of FOOTER_GROUPS) {
          await expect(homePage.footer.heading(group.heading)).toBeVisible();
          for (const link of group.links) {
            await expect(homePage.footer.link(link.name)).toHaveAttribute('href', hrefPattern(link.path, link.query));
          }
        }
        for (const link of FOOTER_LEGAL_LINKS) {
          await expect(homePage.footer.link(link.name)).toHaveAttribute('href', hrefPattern(link.path, link.query));
        }
      });

      await network.step('Verify external social and app-download links by href only', async () => {
        await expect(homePage.footer.heading('Follow Us On')).toBeVisible();
        await expect(homePage.footer.heading('Download Tata Neu')).toBeVisible();
        for (const external of FOOTER_EXTERNAL_LINKS) {
          await expect(homePage.footer.externalLinks(external.hrefPrefix)).toHaveCount(external.expectedCount);
        }
      });

      await network.step('Verify the footer contains no unexpected links and shows the copyright', async () => {
        await expect(homePage.footer.links).toHaveCount(FOOTER_LINK_TOTAL);
        await expect(homePage.footer.copyright).toBeVisible();
      });
    },
  );

  for (const link of [
    { name: 'Help & Support', path: '/help' },
    { name: 'Privacy Policy', path: '/login/privacypolicy' },
  ]) {
    test(
      `HOME-FTR-002 footer "${link.name}" opens ${link.path}`,
      {
        tag: REGRESSION_TAGS,
        annotation: { type: 'requirement', description: 'REQ-HOME-009' },
      },
      async ({ page, homePage, baseURL }) => {
        await homePage.open();
        await homePage.footer.link(link.name).scrollIntoViewIfNeeded();
        await homePage.footer.link(link.name).click();
        await expect(page).toHaveURL(urlPattern(link.path));
        await expectSameOriginLanding(page, baseURL);
      },
    );
  }
});

test.describe('Optional app-download nudge', () => {
  test(
    'HOME-NUD-001 app nudge can be closed when it is shown and the page stays usable',
    {
      tag: REGRESSION_TAGS,
      annotation: { type: 'requirement', description: 'REQ-HOME-008' },
    },
    async ({ homePage }) => {
      await homePage.open({ dismissNudge: false });

      // The nudge is CMS-driven, so its absence is valid. Whether it was shown is recorded in the report.
      const outcome = await homePage.appNudge.closeIfShown();
      test.info().annotations.push({ type: 'app-nudge', description: outcome });

      await expect(homePage.appNudge.root).toBeHidden();
      await expect(homePage.header.loginLink).toBeVisible();
      await expect(homePage.sideNav.root).toBeVisible();
    },
  );
});

test.describe('Desktop layout', () => {
  test(
    'HOME-RSP-001 desktop layout shows the side navigation without horizontal overflow',
    {
      tag: [...REGRESSION_TAGS, '@cross-browser'],
      annotation: { type: 'requirement', description: 'REQ-HOME-010' },
    },
    async ({ page, homePage }) => {
      await homePage.open();
      await expect(homePage.sideNav.root).toBeVisible();
      await expect(homePage.sideNav.bottomNavigation).toBeHidden();

      const viewport = page.viewportSize();
      expect(viewport).not.toBeNull();
      const sideNavBox = await homePage.sideNav.root.boundingBox();
      expect(sideNavBox).not.toBeNull();
      expect(sideNavBox?.x).toBeGreaterThanOrEqual(0);
      expect((sideNavBox?.x ?? 0) + (sideNavBox?.width ?? 0)).toBeLessThanOrEqual(viewport?.width ?? 0);

      const horizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(horizontalOverflow).toBeLessThanOrEqual(0);
    },
  );
});
