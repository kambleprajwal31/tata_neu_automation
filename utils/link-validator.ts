import type { InventoryItem } from './interactive-element-inventory';

/** Hosts that footer and promo links may legitimately point to besides the configured site. */
const KNOWN_EXTERNAL_HOSTS: readonly string[] = [
  'www.instagram.com',
  'www.facebook.com',
  'www.youtube.com',
  'twitter.com',
  'in.linkedin.com',
  'www.marketbrew.in',
  'neu.in',
  'www.tataneupolicy.com',
];

export interface LinkIssue {
  readonly inventoryId: string;
  readonly href: string;
  readonly problem: string;
}

/**
 * Level 1 link validation (DOM only): no network traffic. Returns every problem found so the
 * test can assert an empty list and show all offenders at once.
 */
export function validateLinkDom(items: readonly InventoryItem[], siteHost: string): LinkIssue[] {
  const issues: LinkIssue[] = [];
  for (const item of items) {
    if (item.role !== 'link') {
      continue;
    }
    const report = (problem: string): void => {
      issues.push({ inventoryId: item.id, href: (item.href ?? '').split('?')[0] ?? '', problem });
    };
    const href = item.href?.trim() ?? '';
    if (href === '' || href === '#') {
      report('empty or "#" href');
      continue;
    }
    if (/^javascript:/i.test(href)) {
      report('javascript: href');
      continue;
    }
    const url = new URL(href, `https://${siteHost}/`);
    // The local replay capture rewrites same-origin hrefs to absolute http://localhost:3000 URLs.
    const localHttp = siteHost.startsWith('localhost') && url.protocol === 'http:';
    if (url.protocol !== 'https:' && !localHttp) {
      report(`unexpected protocol ${url.protocol}`);
      continue;
    }
    const internal = url.host === siteHost || url.host.endsWith(`.${siteHost.replace(/^www\./, '')}`);
    if (!internal && !KNOWN_EXTERNAL_HOSTS.includes(url.host)) {
      report(`unexpected host ${url.host}`);
    }
    if (item.target === '_blank' && !/\bno(opener|referrer)\b/.test(item.rel ?? '')) {
      report('target=_blank without rel=noopener/noreferrer');
    }
    if (item.accessibleName === '') {
      report('link has no accessible name');
    }
  }
  return issues;
}
