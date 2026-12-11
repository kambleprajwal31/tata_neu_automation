import type { Locator, Page } from '@playwright/test';

/** Desktop side navigation plus the mobile bottom navigation that must stay hidden on desktop. */
export class SideNavComponent {
  readonly root: Locator;
  readonly bottomNavigation: Locator;

  constructor(page: Page) {
    this.root = page.getByRole('navigation', { name: 'Main navigation', exact: true });
    this.bottomNavigation = page.getByRole('navigation', { name: 'Bottom Navigation', exact: true });
  }

  item(name: string): Locator {
    return this.root.getByRole('link', { name, exact: true });
  }
}
