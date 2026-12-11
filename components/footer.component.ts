import type { Locator, Page } from '@playwright/test';

/**
 * Homepage footer. The <footer> sits inside <main>, so it is not exposed as a contentinfo landmark;
 * it is located by element name.
 */
export class FooterComponent {
  readonly root: Locator;
  readonly copyright: Locator;
  readonly links: Locator;

  constructor(page: Page) {
    this.root = page.locator('footer');
    this.copyright = this.root.getByText(/© Copyright \d{4}\. All Rights Reserved/);
    this.links = this.root.getByRole('link');
  }

  heading(name: string): Locator {
    return this.root.getByRole('heading', { level: 2, name, exact: true });
  }

  link(name: string): Locator {
    return this.root.getByRole('link', { name, exact: true });
  }

  /** Social and download links are named by their raw URL, so they are located by href prefix. */
  externalLinks(hrefPrefix: string): Locator {
    return this.root.locator(`a[href^="${hrefPrefix}"]`);
  }
}
