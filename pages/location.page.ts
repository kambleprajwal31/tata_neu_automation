import type { Locator, Page } from '@playwright/test';

/**
 * Delivery-location selection landing page. The suite never selects an address and never uses
 * "Use my current location", because both change state or request geolocation.
 */
export class LocationPage {
  readonly title: Locator;
  readonly addressSearchInput: Locator;
  readonly useCurrentLocationButton: Locator;
  readonly guestSignInPrompt: Locator;

  constructor(page: Page) {
    this.title = page.getByText('Select an address', { exact: true });
    this.addressSearchInput = page.getByRole('textbox', { name: 'Search your area, street, building...' });
    this.useCurrentLocationButton = page.getByRole('button', { name: 'Use my current location' });
    this.guestSignInPrompt = page.getByText('Sign in to see your saved addresses or add a new address', {
      exact: true,
    });
  }
}
