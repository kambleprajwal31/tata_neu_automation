import { expect, type Locator, type Page } from '@playwright/test';
import { AppNudgeComponent, type NudgeOutcome } from '../components/app-nudge.component';
import { FooterComponent } from '../components/footer.component';
import { HeaderComponent } from '../components/header.component';
import { SideNavComponent } from '../components/side-nav.component';
import { ROUTES } from '../constants/routes';

export class HomePage {
  readonly header: HeaderComponent;
  readonly sideNav: SideNavComponent;
  readonly footer: FooterComponent;
  readonly appNudge: AppNudgeComponent;
  readonly mainLandmark: Locator;
  readonly heading: Locator;
  readonly handpickedHeading: Locator;
  readonly handpickedNext: Locator;
  readonly handpickedPrev: Locator;
  /** The hero list is identified by its unique EXPLORE card, because the lists carry no accessible name. */
  private readonly heroList: Locator;

  constructor(private readonly page: Page) {
    this.header = new HeaderComponent(page);
    this.sideNav = new SideNavComponent(page);
    this.footer = new FooterComponent(page);
    this.appNudge = new AppNudgeComponent(page);
    this.mainLandmark = page.getByRole('main');
    this.heading = page.getByRole('heading', { level: 1 });
    this.handpickedHeading = page.getByText('Handpicked for you', { exact: true });
    this.handpickedNext = page.getByRole('button', { name: 'Next slide in Handpicked for you', exact: true });
    this.handpickedPrev = page.getByRole('button', { name: 'Previous slide in Handpicked for you', exact: true });
    this.heroList = page
      .getByRole('list')
      .filter({ has: page.getByRole('link', { name: 'EXPLORE', exact: true }) });
  }

  heroCard(name: string): Locator {
    return this.heroList.getByRole('link', { name, exact: true });
  }

  /**
   * Opens the homepage and waits for the h1. The optional app nudge is closed unless the caller
   * is testing the nudge itself.
   */
  async open(options: { dismissNudge?: boolean } = {}): Promise<NudgeOutcome | 'left-open'> {
    await this.page.goto(ROUTES.home);
    await expect(this.heading).toBeVisible();
    if (options.dismissNudge === false) {
      return 'left-open';
    }
    return this.appNudge.closeIfShown();
  }
}
