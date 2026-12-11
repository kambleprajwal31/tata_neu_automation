import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '../fixtures';
import { ROUTES } from '../constants/routes';
import { SIDE_NAV_ITEMS } from '../test-data/home';
import { tabUntilFocused } from '../utils/keyboard';
import { scrollThroughPage } from '../utils/interactive-element-inventory';
import { urlPattern } from '../utils/url-patterns';

const A11Y_TAGS = ['@accessibility', '@desktop', '@production-safe'];
const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const MAX_TABS = 40;

test.describe('Homepage accessibility (automated checks only; not a compliance claim)', () => {
  test(
    'HOME-A11Y-001 axe finds no critical or serious WCAG 2.2 A/AA violations',
    { tag: A11Y_TAGS, annotation: { type: 'requirement', description: 'REQ-HOME-011' } },
    async ({ page, homePage }, testInfo) => {
      await homePage.open({ dismissNudge: false });
      await scrollThroughPage(page);
      await expect(homePage.footer.copyright).toBeVisible();

      const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      await testInfo.attach('axe-results.json', {
        body: JSON.stringify(
          results.violations.map((violation) => ({
            rule: violation.id,
            impact: violation.impact,
            help: violation.help,
            nodes: violation.nodes.map((node) => node.target.join(' ')),
          })),
          null,
          2,
        ),
        contentType: 'application/json',
      });

      const blocking = results.violations
        .filter((violation) => violation.impact === 'critical' || violation.impact === 'serious')
        .map((violation) => `${violation.id} (${violation.impact}): ${violation.nodes.length} node(s)`);
      expect(blocking).toEqual([]);
    },
  );

  test(
    'HOME-A11Y-002 structure: one h1, ordered headings, no duplicate ids, images have alt attributes',
    { tag: A11Y_TAGS, annotation: { type: 'requirement', description: 'REQ-HOME-011' } },
    async ({ page, homePage }) => {
      await homePage.open();
      await scrollThroughPage(page);

      await expect(homePage.heading).toHaveCount(1);
      const headingLevels = await page.getByRole('heading').evaluateAll((nodes) =>
        nodes.map((node) => Number(node.tagName.slice(1))),
      );
      const skipped = headingLevels.filter((level, index) => index > 0 && level - (headingLevels[index - 1] ?? 0) > 1);
      expect(skipped, 'heading levels that skip a level').toEqual([]);

      const duplicateIds = await page.evaluate(() => {
        const ids = Array.from(document.querySelectorAll('[id]')).map((node) => node.id);
        return ids.filter((id, index) => ids.indexOf(id) !== index);
      });
      expect(duplicateIds).toEqual([]);
      await expect(page.locator('img:not([alt])')).toHaveCount(0);
    },
  );

  test(
    'HOME-A11Y-003 key controls have meaningful accessible names',
    { tag: A11Y_TAGS, annotation: { type: 'requirement', description: 'REQ-HOME-011' } },
    async ({ homePage }) => {
      await homePage.open({ dismissNudge: false });

      await expect(homePage.header.loginLink).toHaveAccessibleName('Login / Sign Up');
      await expect(homePage.header.deliveryLocationLink).toHaveAccessibleName(/^Change delivery location - .+/);
      await expect(homePage.sideNav.root).toHaveAccessibleName('Main navigation');

      // The nudge is optional. When shown, its close control must be named by its purpose (finding A11Y-01).
      const nudgeShown = await homePage.appNudge.root.isVisible();
      test.info().annotations.push({ type: 'app-nudge', description: nudgeShown ? 'shown' : 'not-shown' });
      if (nudgeShown) {
        await expect(homePage.appNudge.closeButton).toHaveAccessibleName(/close|dismiss/i);
      }
    },
  );

  test(
    'HOME-A11Y-004 keyboard: delivery-location link is reachable, shows focus and activates with Enter',
    { tag: A11Y_TAGS, annotation: { type: 'requirement', description: 'REQ-HOME-011' } },
    async ({ page, homePage }) => {
      await homePage.open();
      const { deliveryLocationLink } = homePage.header;

      const focusIndicator = (): Promise<string[]> =>
        deliveryLocationLink.evaluate((node) => {
          const style = getComputedStyle(node);
          return [style.outlineStyle, style.outlineWidth, style.outlineColor, style.boxShadow];
        });
      const indicatorBeforeFocus = await focusIndicator();

      const presses = await tabUntilFocused(page, deliveryLocationLink, MAX_TABS);
      expect(presses, `delivery-location link focused within ${MAX_TABS} Tab presses`).toBeGreaterThan(0);
      await expect(deliveryLocationLink).toBeFocused();
      expect(await deliveryLocationLink.evaluate((node) => node.matches(':focus-visible'))).toBe(true);
      // :focus-visible alone does not prove an indicator is drawn: the computed outline/shadow must change.
      expect(await focusIndicator()).not.toEqual(indicatorBeforeFocus);

      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(urlPattern(ROUTES.locationSelection));
    },
  );

  test(
    'HOME-A11Y-005 keyboard: side navigation items are reachable in order',
    { tag: A11Y_TAGS, annotation: { type: 'requirement', description: 'REQ-HOME-011' } },
    async ({ page, homePage }) => {
      await homePage.open();

      const [first, ...rest] = SIDE_NAV_ITEMS;
      expect(first).toBeDefined();
      const firstPresses = await tabUntilFocused(page, homePage.sideNav.item(first?.name ?? ''), MAX_TABS);
      expect(firstPresses, `${first?.name} focused within ${MAX_TABS} Tab presses`).toBeGreaterThan(0);
      // Each following item must be the very next tab stop.
      for (const item of rest) {
        expect(await tabUntilFocused(page, homePage.sideNav.item(item.name), 1), `${item.name} is the next tab stop`).toBe(1);
      }
    },
  );

  test(
    'HOME-A11Y-006 keyboard: optional nudge can be closed with Enter when it is shown',
    { tag: A11Y_TAGS, annotation: { type: 'requirement', description: 'REQ-HOME-008' } },
    async ({ page, homePage }) => {
      await homePage.open({ dismissNudge: false });
      const shown = await homePage.appNudge.root.isVisible();
      test.info().annotations.push({ type: 'app-nudge', description: shown ? 'shown' : 'not-shown' });
      if (!shown) {
        return;
      }

      await homePage.appNudge.closeButton.focus();
      await expect(homePage.appNudge.closeButton).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(homePage.appNudge.root).toBeHidden();
    },
  );
});
