import type { Locator, Page } from '@playwright/test';

export const homeLocators = {
  main: (page: Page): Locator => page.getByRole('main'),
  heading: (page: Page): Locator => page.getByRole('heading', { level: 1 }),
  logoButton: (page: Page): Locator => page.getByRole('main').getByRole('button', { name: 'Tata Neu', exact: true }),
  deliveryLocationLink: (page: Page): Locator => page.getByRole('link', { name: /^Change delivery location/ }),
  loginLink: (page: Page): Locator => page.getByRole('link', { name: 'Login / Sign Up', exact: true }),
  menuButton: (page: Page): Locator => page.getByRole('button', { name: 'Hamburger menu', exact: true }),
  sideNav: (page: Page): Locator => page.getByRole('navigation', { name: 'Main navigation', exact: true }),
  bottomNav: (page: Page): Locator => page.getByRole('navigation', { name: 'Bottom Navigation', exact: true }),
  sideNavItem: (page: Page, name: string): Locator => homeLocators.sideNav(page).getByRole('link', { name, exact: true }),
  heroList: (page: Page): Locator => page.getByRole('list').filter({ has: page.getByRole('link', { name: 'EXPLORE', exact: true }) }),
  heroCard: (page: Page, name: string): Locator => homeLocators.heroList(page).getByRole('link', { name, exact: true }),
  handpickedHeading: (page: Page): Locator => page.getByText('Handpicked for you', { exact: true }),
  carouselNext: (page: Page): Locator => page.getByRole('button', { name: 'Next slide in Handpicked for you', exact: true }),
  carouselPrev: (page: Page): Locator => page.getByRole('button', { name: 'Previous slide in Handpicked for you', exact: true }),
  nudgeRoot: (page: Page): Locator => page.getByRole('banner', { name: 'App download nudge', exact: true }),
  nudgeClose: (page: Page): Locator => homeLocators.nudgeRoot(page).getByRole('button').filter({ has: page.getByTestId('neu-icon-close') }),
  footer: (page: Page): Locator => page.locator('footer'),
  footerLink: (page: Page, name: string): Locator => homeLocators.footer(page).getByRole('link', { name, exact: true }),
  copyright: (page: Page): Locator => homeLocators.footer(page).getByText(/©\s*202\d\.?\s*All rights reserved Tata Neu/i),
};

export type HomeLocators = typeof homeLocators;
