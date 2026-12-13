import { expect, type Locator, type Page } from '@playwright/test';
import { FooterComponent } from '../components/footer.component';
import { ROUTES } from '../constants/routes';
import { loyaltyLocators as L } from '../locators/loyalty.locators';

export class LoyaltyPage {
  readonly footer: FooterComponent;
  readonly main: Locator;
  readonly logoButton: Locator;
  readonly deliveryLocationLink: Locator;
  readonly loginLink: Locator;
  readonly menuButton: Locator;
  readonly searchButton: Locator;
  readonly sideNav: Locator;

  constructor(private readonly page: Page) {
    this.footer = new FooterComponent(page);
    this.main = L.main(page);
    this.logoButton = L.logoButton(page);
    this.deliveryLocationLink = L.deliveryLocationLink(page);
    this.loginLink = L.loginLink(page);
    this.menuButton = L.menuButton(page);
    this.searchButton = L.searchButton(page);
    this.sideNav = L.sideNav(page);
  }

  sideNavItem(name: string): Locator { return L.sideNavItem(this.page, name); }
  bannerImages(): Locator { return L.bannerImages(this.page); }
  contentImages(): Locator { return L.contentImages(this.page); }

  async open(): Promise<void> {
    await this.page.goto(ROUTES.loyalty);
    await expect(this.main).toBeVisible();
  }
}
