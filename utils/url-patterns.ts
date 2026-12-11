function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function queryPart(query: string | undefined): string {
  return query === undefined ? '(\\?.*)?' : `\\?(.*&)?${escapeRegExp(query)}(&.*)?`;
}

/** Matches a link `href` that may be relative or absolute, with an optional query containing `query`. */
export function hrefPattern(path: string, query?: string): RegExp {
  return new RegExp(`^(https?://[^/]+)?${escapeRegExp(path)}${queryPart(query)}(#.*)?$`);
}

/** Matches the page URL after navigation. A trailing slash on `path` is optional. */
export function urlPattern(path: string, query?: string): RegExp {
  const normalised = path.length > 1 ? path.replace(/\/$/, '') : '';
  return new RegExp(`^https?://[^/]+${escapeRegExp(normalised)}/?${queryPart(query)}(#.*)?$`);
}
