import { expect, type Locator, type Page } from '@playwright/test';
import { FooterComponent } from '../components/footer.component';
import { categoryLocators as L } from '../locators/category.locators';

export class CategoryPage {
  readonly footer: FooterComponent;
  readonly main: Locator;
  readonly logoButton: Locator;
  readonly deliveryLocationLink: Locator;
  readonly loginLink: Locator;
  readonly menuButton: Locator;
  readonly sideNav: Locator;

  constructor(private readonly page: Page) {
    this.footer = new FooterComponent(page);
    this.main = L.main(page);
    this.logoButton = L.logoButton(page);
    this.deliveryLocationLink = L.deliveryLocationLink(page);
    this.loginLink = L.loginLink(page);
    this.menuButton = L.menuButton(page);
    this.sideNav = L.sideNav(page);
  }

  sectionHeading(name: string): Locator { return L.sectionHeading(this.page, name); }
  card(name: string): Locator { return L.categoryCard(this.page, name); }
  sideNavItem(name: string): Locator { return L.sideNavItem(this.page, name); }

  async open(): Promise<void> {
    await this.page.goto('/categories');
    await expect(this.main).toBeVisible();
  }
}
