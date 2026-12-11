import { expect, test } from '../fixtures';
import { classifyAll, summarise, writeArtifacts } from '../utils/coverage-audit';
import { collectInventory, scrollThroughPage } from '../utils/interactive-element-inventory';
import { FOOTER_LINK_TOTAL, HERO_CARDS, SIDE_NAV_ITEMS } from '../test-data/home';

test(
  'HOME-DSC-001 every discovered interactive element has a coverage status',
  {
    tag: ['@regression', '@desktop', '@production-safe'],
    annotation: { type: 'requirement', description: 'REQ-HOME-007, REQ-HOME-009, REQ-HOME-010' },
  },
  async ({ page, homePage, network }, testInfo) => {
    await network.step('Open the homepage with the optional nudge left in place', async () => {
      await homePage.open({ dismissNudge: false });
    });

    const discovery = await network.step('Scroll top to bottom and collect the element inventory', async () => {
      await scrollThroughPage(page);
      await expect(homePage.footer.copyright).toBeVisible();
      return collectInventory(page);
    });

    const classified = classifyAll(discovery.items);
    const summary = summarise(classified);

    await network.step('Write inventory and coverage artifacts', async () => {
      const locationLabel = await homePage.header.deliveryLocationLink.getAttribute('aria-label');
      writeArtifacts(
        'artifacts',
        {
          BASE_URL: String(testInfo.project.use.baseURL),
          project: testInfo.project.name,
          viewport: '1440x900',
          testDate: new Date().toISOString().slice(0, 10),
          authentication: 'guest',
          locationState: locationLabel ?? 'not available',
          documentHeight: String(discovery.documentHeight),
        },
        discovery,
        classified,
        summary,
      );
      await testInfo.attach('coverage-summary.json', { body: JSON.stringify(summary, null, 2), contentType: 'application/json' });
    });

    await network.step('Verify every baseline element was discovered exactly once', async () => {
      const visible = classified.filter((item) => item.visible);
      for (const card of HERO_CARDS) {
        expect(visible.filter((item) => item.section === 'main-content' && item.accessibleName === card.name), `hero card ${card.name}`).toHaveLength(1);
      }
      for (const entry of SIDE_NAV_ITEMS) {
        expect(visible.filter((item) => item.section === 'side-navigation' && item.accessibleName === entry.name), `side nav ${entry.name}`).toHaveLength(1);
      }
      expect(visible.filter((item) => item.section === 'footer' && item.role === 'link')).toHaveLength(FOOTER_LINK_TOTAL);
    });

    await network.step('Verify no element is unclassified', async () => {
      const unclassified = classified.filter((item) => item.status === 'UNCLASSIFIED').map((item) => `${item.id} ${item.section} ${item.role} "${item.accessibleName}" - ${item.reason}`);
      expect(unclassified).toEqual([]);
      expect(summary.classifiedCoveragePercent).toBe(100);
    });

    await network.step('Repeat discovery after dismissing the optional nudge', async () => {
      await homePage.appNudge.closeIfShown();
      const afterDismiss = await collectInventory(page);
      expect(afterDismiss.items.filter((item) => item.section === 'app-nudge')).toEqual([]);
      expect(classifyAll(afterDismiss.items).filter((item) => item.status === 'UNCLASSIFIED')).toEqual([]);
    });
  },
);
