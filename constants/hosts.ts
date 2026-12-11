/**
 * Host classification used by the network monitor. Evidence: live observation of the homepage
 * (guest, Chromium, 1440x900). Confirm with the site owner before treating this as final.
 */

/** First-party hosts whose failures are release-relevant. The BASE_URL host is added at runtime. */
export const CRITICAL_FIRST_PARTY_HOSTS: readonly string[] = [
  'www.tataneu.com',
  'tataneu.com',
  'api.tatadigital.com',
  'ik.imagekit.io',
];

/** First-party telemetry paths (bot-manager beacons). Not user-facing, so not release-relevant. */
export const NON_CRITICAL_PATH_PREFIXES: readonly string[] = ['/akam/', '/_bm/'];

/** Resource types that the monitor reports when they fail on a critical first-party host. */
export const CRITICAL_RESOURCE_TYPES: readonly string[] = [
  'document',
  'script',
  'stylesheet',
  'image',
  'fetch',
  'xhr',
];

/** Third-party analytics and marketing hosts. Safe to block in resilience tests. */
export const ANALYTICS_URL_PATTERN =
  /^https?:\/\/([^/]+\.)?(googletagmanager\.com|google-analytics\.com|analytics\.google\.com|clarity\.ms|doubleclick\.net|googleadservices\.com)\//;

/** Browser engines report user-cancelled requests differently; these are cancellations, not server failures. */
export const CANCELLED_REQUEST_PATTERN = /ERR_ABORTED|NS_BINDING_ABORTED|cancell?ed/i;
