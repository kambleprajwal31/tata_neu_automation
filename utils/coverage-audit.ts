import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  FOOTER_EXTERNAL_LINKS,
  FOOTER_GROUPS,
  FOOTER_LEGAL_LINKS,
  HERO_CARDS,
  SIDE_NAV_ITEMS,
} from '../test-data/home';
import type { CoverageStatus, DiscoveryResult, InventoryItem } from './interactive-element-inventory';

export interface ClassifiedItem extends InventoryItem {
  readonly status: CoverageStatus;
  readonly reason: string;
  readonly testCaseId: string | null;
}

export interface CoverageSummary {
  totalDiscovered: number;
  uniqueBusinessInteractions: number;
  automated: number;
  assertedWithoutClick: number;
  coveredByComponentTest: number;
  manualOnly: number;
  blocked: number;
  outOfScope: number;
  duplicateRepresentations: number;
  unclassified: number;
  classifiedCoveragePercent: number;
  automationCoveragePercent: number;
}

const CLICKED_FOOTER_LINKS = new Set(['Help & Support', 'Privacy Policy']);
const FOOTER_NAMES = new Set([
  ...FOOTER_GROUPS.flatMap((group) => group.links.map((link) => link.name)),
  ...FOOTER_LEGAL_LINKS.map((link) => link.name),
]);
const SIDE_NAV_NAMES = new Set(SIDE_NAV_ITEMS.map((item) => item.name));
const HERO_NAMES = new Set(HERO_CARDS.map((card) => card.name));

const interactiveKey = (item: InventoryItem): string => `${item.section}|${item.role}|${item.accessibleName || item.href || item.testId || item.tag}`;

type Verdict = Pick<ClassifiedItem, 'status' | 'reason' | 'testCaseId'>;
const verdict = (status: CoverageStatus, reason: string, testCaseId: string | null = null): Verdict => ({ status, reason, testCaseId });

function classifyVisible(item: InventoryItem): Verdict {
  const isLink = item.role === 'link';
  const isButton = item.role === 'button';

  if (item.insideInteractiveParent) {
    return verdict('COVERED_BY_COMPONENT_TEST', 'Decorative icon or child of an interactive parent; the parent control is classified.');
  }
  switch (item.section) {
    case 'app-nudge':
      return isButton
        ? verdict('AUTOMATED', 'Optional nudge close control is present and dismisses the nudge.', 'HOME-NUD-001')
        : verdict('UNCLASSIFIED', 'Unexpected control inside the app nudge.');
    case 'header':
      if (isLink && item.href?.startsWith('/login')) {
        return verdict('AUTOMATED', 'Login / Sign Up opens the login landing page.', 'HOME-HDR-001');
      }
      if (isLink && item.ariaLabel?.startsWith('Change delivery location')) {
        return verdict('AUTOMATED', 'Delivery location opens address selection.', 'HOME-SMK-004');
      }
      if (isButton && item.accessibleName === 'Tata Neu') {
        return verdict('ASSERTED_WITHOUT_CLICK', 'Logo button: presence and name asserted; click destination is not confirmed (REQUIRES_CONFIRMATION).', 'HOME-SMK-002');
      }
      if (isButton && item.accessibleName === 'Hamburger menu') {
        return verdict('ASSERTED_WITHOUT_CLICK', 'Hamburger menu: presence/name/focus asserted; opened menu content is not stable-contract tested.', 'HOME-HDR-002');
      }
      return verdict('UNCLASSIFIED', 'Unexpected header control.');
    case 'side-navigation':
      return isLink && SIDE_NAV_NAMES.has(item.accessibleName)
        ? verdict('AUTOMATED', 'Side navigation item navigates to its baseline destination.', item.accessibleName === 'Home' ? 'HOME-NAV-003' : 'HOME-NAV-002')
        : verdict('UNCLASSIFIED', 'Side navigation item outside the baseline.');
    case 'mobile-bottom-navigation':
      return verdict('OUT_OF_SCOPE', 'Mobile bottom navigation; mobile is future scope (REQ-HOME-006 deferred).');
    case 'footer': {
      if (!isLink) return verdict('UNCLASSIFIED', 'Unexpected non-link footer control.');
      const external = FOOTER_EXTERNAL_LINKS.find((entry) => item.href?.startsWith(entry.hrefPrefix));
      if (external) return verdict('ASSERTED_WITHOUT_CLICK', 'Third-party destination: href prefix asserted, never opened.', 'HOME-FTR-001');
      if (FOOTER_NAMES.has(item.accessibleName)) {
        return CLICKED_FOOTER_LINKS.has(item.accessibleName)
          ? verdict('AUTOMATED', 'Footer link opens its destination.', 'HOME-FTR-002')
          : verdict('ASSERTED_WITHOUT_CLICK', 'Footer link href asserted; same-origin destination is covered by the baseline.', 'HOME-FTR-001');
      }
      return verdict('UNCLASSIFIED', 'Footer link outside the baseline.');
    }
    case 'main-content':
      if (isLink && HERO_NAMES.has(item.accessibleName)) return verdict('AUTOMATED', 'Baseline hero category card navigates to its destination.', 'HOME-CAT-002');
      if (isButton && /slide in Handpicked for you$/i.test(item.accessibleName)) {
        return verdict('AUTOMATED', 'Handpicked carousel control is present and operable.', 'HOME-CAR-001');
      }
      if (isLink) return verdict('OUT_OF_SCOPE', 'Campaign, spotlight or personalised tile; content and order are dynamic (REQ-HOME-007 excludes them).');
      return verdict('OUT_OF_SCOPE', 'Non-link main-content control outside the homepage baseline.');
  }
}

export function classifyAll(items: readonly InventoryItem[]): ClassifiedItem[] {
  const visibleKeys = new Set(items.filter((item) => item.visible).map(interactiveKey));
  const visibleHrefs = new Set(items.filter((item) => item.visible && item.href).map((item) => item.href));
  return items.map((item) => {
    if (item.visible) {
      return { ...item, ...classifyVisible(item) };
    }
    if (item.section === 'mobile-bottom-navigation') {
      return { ...item, ...verdict('OUT_OF_SCOPE', 'Mobile bottom navigation; mobile is future scope (REQ-HOME-006 deferred).') };
    }
    if (visibleKeys.has(interactiveKey(item)) || (item.href !== null && visibleHrefs.has(item.href))) {
      return { ...item, ...verdict('DUPLICATE_REPRESENTATION', 'Hidden at desktop; a visible representation with the same role and name or href exists.') };
    }
    if (item.section === 'main-content') {
      return { ...item, ...verdict('OUT_OF_SCOPE', 'Not rendered at desktop 1440x900 (hidden carousel slide, mobile representation or campaign tile); not reachable by a desktop user.') };
    }
    return { ...item, ...verdict('UNCLASSIFIED', 'Hidden element without a visible equivalent; needs triage.') };
  });
}

export function summarise(classified: readonly ClassifiedItem[]): CoverageSummary {
  const count = (status: CoverageStatus): number => classified.filter((item) => item.status === status).length;
  const unique = (statuses: readonly CoverageStatus[]): number =>
    new Set(classified.filter((item) => statuses.includes(item.status)).map(interactiveKey)).size;

  const automatable = unique(['AUTOMATED', 'ASSERTED_WITHOUT_CLICK', 'BLOCKED']);
  const automated = unique(['AUTOMATED']);
  const total = classified.length;
  return {
    totalDiscovered: total,
    uniqueBusinessInteractions: new Set(classified.filter((item) => item.status !== 'DUPLICATE_REPRESENTATION').map(interactiveKey)).size,
    automated: count('AUTOMATED'),
    assertedWithoutClick: count('ASSERTED_WITHOUT_CLICK'),
    coveredByComponentTest: count('COVERED_BY_COMPONENT_TEST'),
    manualOnly: count('MANUAL_ONLY'),
    blocked: count('BLOCKED'),
    outOfScope: count('OUT_OF_SCOPE'),
    duplicateRepresentations: count('DUPLICATE_REPRESENTATION'),
    unclassified: count('UNCLASSIFIED'),
    classifiedCoveragePercent: total === 0 ? 0 : Number((((total - count('UNCLASSIFIED')) / total) * 100).toFixed(1)),
    automationCoveragePercent: automatable === 0 ? 0 : Number(((automated / automatable) * 100).toFixed(1)),
  };
}

export function writeArtifacts(
  directory: string,
  environment: Record<string, string>,
  discovery: DiscoveryResult,
  classified: readonly ClassifiedItem[],
  summary: CoverageSummary,
): void {
  mkdirSync(directory, { recursive: true });
  writeFileSync(
    join(directory, 'homepage-element-inventory.json'),
    JSON.stringify({ environment, summary, customClickables: discovery.customClickables, items: classified }, null, 2),
  );
  const rows = classified.map(
    (item) =>
      `| ${item.id} | ${item.section} | ${item.role} | ${item.accessibleName.replace(/\|/g, '\\|') || '(none)'} | ${item.href?.split('?')[0] ?? ''} | ${item.visible ? 'visible' : 'hidden'} | ${item.status} | ${item.testCaseId ?? ''} | ${item.reason.replace(/\|/g, '\\|')} |`,
  );
  const markdown = [
    '# Homepage element inventory (desktop 1440x900, guest)',
    '',
    ...Object.entries(environment).map(([key, value]) => `- ${key}: ${value}`),
    '',
    'Accessible names in this report are approximations. Playwright computed names are used by the tests.',
    '',
    '## Coverage summary',
    '',
    ...Object.entries(summary).map(([key, value]) => `- ${key}: ${value}`),
    '',
    `Custom clickable elements without a semantic role (REQUIRES_CONFIRMATION): ${discovery.customClickables.length}`,
    '',
    '| ID | Section | Role | Name | Href | State | Status | Test case | Reason |',
    '|---|---|---|---|---|---|---|---|---|',
    ...rows,
    '',
  ].join('\n');
  writeFileSync(join(directory, 'homepage-element-inventory.md'), markdown);
}
