import type { Locator, Page } from '@playwright/test';

/** Header controls. The site has no <header> landmark, so controls are located by role and accessible name. */
export class HeaderComponent {
  readonly logoButton: Locator;
  readonly deliveryLocationLink: Locator;
  readonly loginLink: Locator;
  readonly menuButton: Locator;

  constructor(page: Page) {
    this.logoButton = page.getByRole('main').getByRole('button', { name: 'Tata Neu', exact: true });
    this.deliveryLocationLink = page.getByRole('link', { name: /^Change delivery location/ });
    // A second "Login / Sign Up" link exists but is hidden on desktop; role queries ignore hidden elements.
    this.loginLink = page.getByRole('link', { name: 'Login / Sign Up', exact: true });
    this.menuButton = page.getByRole('button', { name: 'Hamburger menu', exact: true });
  }
}
