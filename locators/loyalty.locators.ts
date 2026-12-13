import type { Locator, Page } from '@playwright/test';

export const loyaltyLocators = {
  main: (page: Page): Locator => page.getByRole('main'),
  logoButton: (page: Page): Locator => page.getByRole('button', { name: 'Tata Neu', exact: true }).first(),
  logoFallback: (page: Page): Locator => page.locator('button').filter({ has: page.getByText('Tata Neu', { exact: true }) }).first(),
  deliveryLocationLink: (page: Page): Locator => page.getByRole('link', { name: /^Change delivery location/ }).first(),
  loginLink: (page: Page): Locator => page.getByRole('link', { name: 'Login / Sign Up', exact: true }).first(),
  menuButton: (page: Page): Locator => page.getByRole('button', { name: 'Hamburger menu', exact: true }),
  searchButton: (page: Page): Locator => page.getByRole('button', { name: 'Search for', exact: true }).first(),
  sideNav: (page: Page): Locator => page.getByRole('navigation', { name: 'Main navigation', exact: true }),
  sideNavItem: (page: Page, name: string): Locator => loyaltyLocators.sideNav(page).getByRole('link', { name, exact: true }),
  bannerImages: (page: Page): Locator => page.getByRole('main').locator('img[src*="SiteOperations/Loyalty"]'),
  visibleBannerImage: (page: Page): Locator => loyaltyLocators.bannerImages(page).filter({ visible: true }).first(),
  bannerImageAny: (page: Page): Locator => page.getByRole('main').locator('img[src*="loyalty" i]').first(),
  contentImages: (page: Page): Locator => page.getByRole('main').locator('img[src*="sanity"]'),
  visibleContentImage: (page: Page): Locator => loyaltyLocators.contentImages(page).filter({ visible: true }).first(),
  footer: (page: Page): Locator => page.locator('footer'),
  copyright: (page: Page): Locator => loyaltyLocators.footer(page).getByText(/All Rights Reserved/i),
};
