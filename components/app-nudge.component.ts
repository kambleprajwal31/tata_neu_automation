import { expect, type Locator, type Page } from '@playwright/test';

export type NudgeOutcome = 'closed' | 'not-shown';

/** Optional app-download nudge. It is CMS-driven, so its absence is valid. */
export class AppNudgeComponent {
  readonly root: Locator;
  readonly closeButton: Locator;
  readonly downloadText: Locator;
  readonly qrImage: Locator;

  constructor(page: Page) {
    this.root = page.getByRole('banner', { name: 'App download nudge', exact: true });
    // The control is identified by its icon test id so the accessible-name check cannot depend on the name under test.
    this.closeButton = this.root.getByRole('button').filter({ has: page.getByTestId('neu-icon-close') });
    this.downloadText = this.root.getByText('Download Tata Neu', { exact: true });
    this.qrImage = this.root.locator('img');
  }

  /**
   * Closes the nudge when it is shown. Returns what happened so tests can record it.
   * shortcut: the nudge is server-rendered, so an early click can land before React attaches its handler and the
   * app exposes no readiness signal; click and hidden-assertion are retried together. Upgrade to a single click
   * once the app exposes a hydration marker.
   */
  async closeIfShown(): Promise<NudgeOutcome> {
    if (!(await this.root.isVisible())) {
      return 'not-shown';
    }
    await expect(async () => {
      if (await this.root.isVisible()) {
        await this.closeButton.click({ timeout: 2_000 });
      }
      await expect(this.root).toBeHidden({ timeout: 2_000 });
    }).toPass({ timeout: 20_000 });
    return 'closed';
  }
}
