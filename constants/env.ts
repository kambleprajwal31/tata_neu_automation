export const DEFAULT_BASE_URL = 'https://www.tataneu.com/';

/**
 * Resolves the target environment. BASE_URL wins; production is used only when it is not supplied.
 * An invalid value throws immediately instead of silently testing a different site.
 */
export function resolveBaseUrl(raw: string | undefined = process.env.BASE_URL): string {
  const value = raw !== undefined && raw.trim() !== '' ? raw.trim() : DEFAULT_BASE_URL;
  const url = new URL(value);
  if (!url.pathname.endsWith('/')) {
    url.pathname = `${url.pathname}/`;
  }
  return url.toString();
}

export const DESKTOP_VIEWPORT = { width: 1440, height: 900 } as const;

/** True when tests run against the local replay capture, which lacks SPA route payloads and emits known 404 noise. */
export function isLocalBaseUrl(baseURL: string | undefined): boolean {
  return baseURL !== undefined && new URL(baseURL).hostname === 'localhost';
}
