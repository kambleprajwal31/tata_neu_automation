import type { Page } from '@playwright/test';

export type CoverageStatus =
  | 'AUTOMATED'
  | 'COVERED_BY_COMPONENT_TEST'
  | 'ASSERTED_WITHOUT_CLICK'
  | 'MANUAL_ONLY'
  | 'OUT_OF_SCOPE'
  | 'BLOCKED'
  | 'DUPLICATE_REPRESENTATION'
  | 'UNCLASSIFIED';

export type Section = 'app-nudge' | 'header' | 'side-navigation' | 'mobile-bottom-navigation' | 'main-content' | 'footer';

export interface InventoryItem {
  readonly id: string;
  readonly section: Section;
  readonly tag: string;
  readonly role: string;
  /** Approximation (aria-label, labelledby, text, img alt, title). Playwright's computed name is authoritative. */
  readonly accessibleName: string;
  readonly text: string;
  readonly href: string | null;
  readonly target: string | null;
  readonly rel: string | null;
  readonly type: string | null;
  readonly ariaLabel: string | null;
  readonly ariaCurrent: string | null;
  readonly ariaExpanded: string | null;
  readonly ariaControls: string | null;
  readonly ariaDisabled: string | null;
  readonly testId: string | null;
  readonly elementId: string | null;
  readonly disabled: boolean;
  readonly visible: boolean;
  readonly keyboardFocusable: boolean;
  /** True for elements that only decorate an interactive parent (for example an icon inside a button). */
  readonly insideInteractiveParent: boolean;
  readonly viewport: 'desktop';
}

export interface CustomClickable {
  readonly section: Section;
  readonly tag: string;
  readonly text: string;
}

export interface DiscoveryResult {
  readonly items: readonly InventoryItem[];
  readonly customClickables: readonly CustomClickable[];
  readonly documentHeight: number;
}

const MAX_SCROLL_STEPS = 25;

/**
 * Scrolls top to bottom in viewport-sized steps and returns to the top. Stops when the document height
 * is the same on two consecutive checks at the bottom. The step count is bounded.
 */
export async function scrollThroughPage(page: Page): Promise<number> {
  let previousHeight = -1;
  let reachedStableBottom = false;
  for (let step = 0; step < MAX_SCROLL_STEPS; step += 1) {
    const state = await page.evaluate(async () => {
      // The site enables smooth scrolling; an instant jump is required for a bounded, deterministic scan.
      window.scrollBy({ top: window.innerHeight, behavior: 'instant' });
      // Two animation frames let lazy-loaded sections react to the scroll position (event-based, no sleep).
      await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      return {
        height: document.documentElement.scrollHeight,
        atBottom: window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1,
      };
    });
    if (state.atBottom && state.height === previousHeight) {
      reachedStableBottom = true;
      break;
    }
    previousHeight = state.height;
  }
  if (!reachedStableBottom) {
    throw new Error(`Page height did not stabilise at the bottom within ${MAX_SCROLL_STEPS} scroll steps`);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  return previousHeight;
}

export async function collectInventory(page: Page): Promise<DiscoveryResult> {
  const raw = await page.evaluate(() => {
    const selector = [
      'a', 'button', 'input', 'select', 'textarea', 'summary',
      '[role="button"]', '[role="link"]', '[role="menuitem"]', '[role="tab"]', '[role="checkbox"]',
      '[role="radio"]', '[role="switch"]', '[role="combobox"]', '[role="slider"]', '[tabindex]', '[data-testid]',
    ].join(',');
    const interactive = 'a[href],button,input,select,textarea,summary,[role="button"],[role="link"]';

    // Icon-font glyphs live in the Unicode private-use area and are not text a user reads.
    const clean = (value: string | null | undefined): string =>
      (value ?? '').replace(/[\uE000-\uF8FF]/g, '').replace(/\s+/g, ' ').trim();
    const sectionOf = (el: Element): string => {
      if (el.closest('#download-app-nudge')) return 'app-nudge';
      if (el.closest('footer')) return 'footer';
      const nav = el.closest('nav');
      if (nav) return nav.getAttribute('aria-label') === 'Bottom Navigation' ? 'mobile-bottom-navigation' : 'side-navigation';
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return 'main-content';
      return rect.top + window.scrollY < 100 ? 'header' : 'main-content';
    };
    const roleOf = (el: Element): string => {
      const explicit = el.getAttribute('role');
      if (explicit) return explicit;
      const tag = el.tagName.toLowerCase();
      if (tag === 'a') return 'link';
      if (tag === 'button') return 'button';
      if (tag === 'input') return el.getAttribute('type') === 'checkbox' ? 'checkbox' : 'textbox';
      if (tag === 'select') return 'combobox';
      if (tag === 'textarea') return 'textbox';
      return 'generic';
    };
    const nameOf = (el: Element): string => {
      const label = clean(el.getAttribute('aria-label'));
      if (label) return label;
      const labelledBy = el.getAttribute('aria-labelledby');
      if (labelledBy) {
        const text = clean(labelledBy.split(/\s+/).map((id) => document.getElementById(id)?.textContent ?? '').join(' '));
        if (text) return text;
      }
      const innerLabel = clean(el.querySelector('[aria-label]')?.getAttribute('aria-label'));
      if (innerLabel) return innerLabel;
      const text = clean(el.textContent);
      if (text) return text;
      const alt = clean(el.querySelector('img[alt]:not([alt=""])')?.getAttribute('alt'));
      if (alt) return alt;
      return clean(el.getAttribute('title') ?? el.getAttribute('placeholder'));
    };
    const isVisible = (el: Element): boolean => {
      const rect = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' && style.display !== 'none';
    };
    const focusable = (el: Element): boolean => {
      const tabindex = el.getAttribute('tabindex');
      if (tabindex !== null) return Number(tabindex) >= 0;
      return el.matches('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary');
    };

    const items = Array.from(document.querySelectorAll(selector)).map((el) => ({
      section: sectionOf(el),
      tag: el.tagName.toLowerCase(),
      role: roleOf(el),
      accessibleName: nameOf(el),
      text: clean(el.textContent).slice(0, 80),
      href: el.getAttribute('href'),
      target: el.getAttribute('target'),
      rel: el.getAttribute('rel'),
      type: el.getAttribute('type'),
      ariaLabel: el.getAttribute('aria-label'),
      ariaCurrent: el.getAttribute('aria-current'),
      ariaExpanded: el.getAttribute('aria-expanded'),
      ariaControls: el.getAttribute('aria-controls'),
      ariaDisabled: el.getAttribute('aria-disabled'),
      testId: el.getAttribute('data-testid'),
      elementId: el.id || null,
      disabled: (el as HTMLButtonElement).disabled === true,
      visible: isVisible(el),
      keyboardFocusable: focusable(el),
      insideInteractiveParent: el.parentElement?.closest(interactive) != null && !el.matches(interactive),
    }));

    const customClickables = Array.from(document.querySelectorAll('body *'))
      .filter((el) => !el.matches(`${interactive},[role],[tabindex]`) && !el.closest(interactive))
      .filter((el) => isVisible(el) && getComputedStyle(el).cursor === 'pointer' && !el.querySelector(interactive))
      .map((el) => ({ section: sectionOf(el), tag: el.tagName.toLowerCase(), text: (el.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 60) }));

    return { items, customClickables, documentHeight: document.documentElement.scrollHeight };
  });

  const items = raw.items.map((item, index) => ({
    id: `INV-${String(index + 1).padStart(3, '0')}`,
    ...item,
    section: item.section as Section,
    viewport: 'desktop' as const,
  }));
  return { items, customClickables: raw.customClickables as CustomClickable[], documentHeight: raw.documentHeight };
}
