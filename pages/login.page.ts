import type { Locator, Page } from '@playwright/test';

/** Login landing page. The suite never types into it and never requests an OTP. */
export class LoginPage {
  readonly title: Locator;
  readonly mobileNumberInput: Locator;
  readonly getOtpButton: Locator;
  readonly termsLink: Locator;
  readonly privacyLink: Locator;

  constructor(page: Page) {
    this.title = page.getByText('Login / Register', { exact: true });
    this.mobileNumberInput = page.getByRole('textbox', { name: 'Mobile Number' });
    this.getOtpButton = page.getByRole('button', { name: 'Get OTP' });
    this.termsLink = page.getByRole('link', { name: 'Terms of Service', exact: true });
    this.privacyLink = page.getByRole('link', { name: 'Privacy Policy', exact: true });
  }
}
