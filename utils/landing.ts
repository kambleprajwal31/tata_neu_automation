import { expect, type Page } from '@playwright/test';

/**
 * Business-level proof that a same-origin navigation actually landed: the browser is on the
 * configured origin, the document has a title, and the application's own error screen is not shown.
 * Exact destination headings are not asserted because no owner-approved copy exists (REQUIRES_CONFIRMATION).
 */
export async function expectSameOriginLanding(page: Page, baseURL: string | undefined): Promise<void> {
  expect(baseURL).toBeDefined();
  const origin = new URL(baseURL ?? '').origin;
  await expect.poll(() => new URL(page.url()).origin).toBe(origin);
  await expect(page).toHaveTitle(/\S/);
  await expect(page.getByText('There was an error!')).toBeHidden();
}
