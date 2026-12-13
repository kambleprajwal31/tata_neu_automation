import type { Locator, Page } from '@playwright/test';

export const categoryLocators = {
  main: (page: Page): Locator => page.getByRole('main'),
  logoButton: (page: Page): Locator => page.getByRole('button', { name: 'Tata Neu', exact: true }).first(),
  deliveryLocationLink: (page: Page): Locator => page.getByRole('link', { name: /^Change delivery location/ }).first(),
  loginLink: (page: Page): Locator => page.getByRole('link', { name: 'Login / Sign Up', exact: true }).first(),
  menuButton: (page: Page): Locator => page.getByRole('button', { name: 'Hamburger menu', exact: true }),
  sideNav: (page: Page): Locator => page.getByRole('navigation', { name: 'Main navigation', exact: true }),
  sideNavItem: (page: Page, name: string): Locator => categoryLocators.sideNav(page).getByRole('link', { name, exact: true }),
  sectionHeading: (page: Page, name: string): Locator => page.getByRole('main').getByRole('heading', { name, exact: true }).first(),
  categoryCard: (page: Page, name: string): Locator => page.getByRole('main').getByRole('link', { name, exact: true }).first(),
  footer: (page: Page): Locator => page.locator('footer'),
  footerLink: (page: Page, name: string): Locator => categoryLocators.footer(page).getByRole('link', { name, exact: true }),
  copyright: (page: Page): Locator => categoryLocators.footer(page).getByText(/All Rights Reserved/i),
};

