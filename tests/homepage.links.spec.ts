import { expect, test } from '../fixtures';
import { validateLinkDom } from '../utils/link-validator';
import { collectInventory, scrollThroughPage } from '../utils/interactive-element-inventory';

test(
  'HOME-LNK-001 every homepage link has a valid, safe href',
  {
    tag: ['@regression', '@desktop', '@production-safe'],
    annotation: { type: 'requirement', description: 'REQ-HOME-009' },
  },
  async ({ page, homePage, network, baseURL }) => {
    await network.step('Open the homepage and scroll to the footer', async () => {
      await homePage.open();
      await scrollThroughPage(page);
      await expect(homePage.footer.copyright).toBeVisible();
    });

    await network.step('Validate every link in the DOM', async () => {
      const { items } = await collectInventory(page);
      const visibleLinks = items.filter((item) => item.visible && item.role === 'link');
      expect(visibleLinks.length).toBeGreaterThan(0);
      expect(validateLinkDom(visibleLinks, new URL(baseURL ?? '').host)).toEqual([]);
    });
  },
);
