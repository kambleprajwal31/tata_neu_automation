# Independent review, execution results and defects (2026-11-30)

## 1. Review findings (independent reviewer, static) and disposition

| # | Sev | File / section | Issue | Disposition |
|---|---|---|---|---|
| 1 | High | `tests/homepage.spec.ts` navigation tests | "URL + h1 hidden" can pass on an error page and rejects valid h1 pages | Fixed: `utils/landing.ts` asserts origin, non-empty title, app error screen absent. Exact destination headings need owner copy (REQUIRES_CONFIRMATION). |
| 2 | High | `utils/url-patterns.ts` | URL pattern accepts any host | Fixed via origin check after every click (`expectSameOriginLanding`). |
| 3 | High | `.github/workflows/playwright.yml` | Overlapping production runs | Fixed: single concurrency group, `cancel-in-progress: false`, regression `needs: smoke`. |
| 4 | Med | `components/app-nudge.component.ts`, A11Y-003 | Locator required the weak name under test | Fixed: close button found via its icon test id; name asserted only when the nudge is shown. |
| 5 | Med | A11Y-005 | Compared link text containing icon glyphs | Fixed: `utils/keyboard.ts` uses focus identity. |
| 6 | Med | A11Y-004 | `:focus-visible` does not prove a visible indicator | Fixed: computed outline/shadow must change on focus. |
| 7 | Med | `HOME-SMK-005` | Network assertion ran before lazy requests | Fixed: full scroll + all visible images complete before asserting. |
| 8 | Med | `HOME-NET-002` | Could pass without blocking anything | Fixed: counts blocked requests, asserts ≥1, blocks service workers. |
| 9 | Med | inventory selector | Anchors without `href` were invisible to link hygiene | Fixed: selector is `a`. |
| 10 | Med | `fixtures/index.ts` | Diagnostics only for tests that used `network` | Fixed: auto fixture with `finally` cleanup. |
| 11 | Med | `scrollThroughPage` | Silent stop at the step limit | Fixed: throws. This exposed smooth scrolling (about 7px per step); fixed with an instant scroll. |
| 12 | Med | nudge close retry | Retried click can mask a first-click failure | **Accepted shortcut**, documented in code: no hydration signal exists. Upgrade when the app exposes one. |

## 2. Compilation and execution (reported separately)

**Compilation:** `tsc --noEmit` exit 0; `scripts/check-forbidden-patterns.mjs` passes (no sleeps, skips, positional locators, empty catch).

**Execution** (production, Chromium headed serial; 1 worker; local retries 0):

| Run | Result |
|---|---|
| First full Chromium run (31 tests) | 17 passed, 15 failed (12 environment, 2 application accessibility defects, 1 automation defect) |
| After fixes, affected tests | HOME-DSC-001 ✔, HOME-LNK-001 ✔, A11Y-002/004/005/006 ✔, NET-002/003 ✔; A11Y-001/003 fail (application); SMK-005 fails (environment) |
| Final smoke, Chromium | 2 passed (SMK-001, SMK-002), 3 failed (SMK-003, SMK-004, SMK-005) |
| Final smoke, Firefox / WebKit (SMK-001 only) | 1 passed each |

The full suite was **not** re-run end to end after the last fixes, so no "all green" claim is made. Firefox/WebKit regression was not run
beyond SMK-001 (reduced load by decision; an earlier parallel run timed out with `NS_ERROR_NET_RESET`).

### First-run failure classification

| Test | Cause | Class |
|---|---|---|
| NAV-002 ×4, NAV-003, CAT-002 NeuCard, FTR-002 ×2, NET-002 (first run), SMK-003, SMK-004, SMK-005 | `net::ERR_HTTP2_PROTOCOL_ERROR` on first-party `/__manifest`, scripts, favicon, fonts in the automated browser; app then shows "There was an error!" or Chromium's error page. The same clicks work in an interactive Chrome session. | **Environment** (bot protection / throttling, CONFIRMED_RUNTIME). Not an application defect until reproduced from an allowlisted client. |
| A11Y-005 | Compared glyph-polluted text | Automation defect, fixed |
| LNK/SMK-005 after strict scroll | Smooth scrolling | Automation defect, fixed |
| A11Y-001, A11Y-003 | See defects | Application defect |

## 3. Confirmed application defects (accessibility)

| ID | Summary | Severity | Evidence | Remediation |
|---|---|---|---|---|
| DEF-A11Y-01 | App nudge close button is named "Icon Button" (and `aria-pressed="false"` on a non-toggle). | Serious | `HOME-A11Y-003` fails: received name "Icon Button" | `aria-label="Close"`, drop `aria-pressed`, add `data-testid="home-app-nudge-close"` |
| DEF-A11Y-02 | axe `label-content-name-mismatch` (serious) on 1 node. | Serious | `HOME-A11Y-001` attachment `axe-results.json` | Make the accessible name contain the visible label text |

Observed but not yet asserted (REQUIRES_CONFIRMATION / review with axe): `role="banner"` on the nudge, homepage footer inside `main` (no `contentinfo`),
no `header` landmark or skip link, hamburger/profile button without an accessible name, footer social/download links named by raw URL.

## 4. Evidence locations
`playwright-report/` (HTML), `test-results/` (traces, screenshots, videos, `junit.xml`), `artifacts/homepage-element-inventory.json|md`
(77 elements discovered, 100% classified, 0 unclassified; automation coverage 36.6% of automatable unique interactions, where
click-free href assertions for external/footer links count as automatable but not automated).

## 5. Not done (stated plainly)
Mobile/tablet discovery and tests (desktop-only decision); bulk HTTP link checking; visual regression; controlled self-healing engine and
learned-locator registry (needs repeated reviewed runs and human approval); Ponytail skill installation (not installable in this runtime, principles followed manually);
supplied-HTML-versus-runtime comparison (no HTML supplied); completion gates are therefore **not** all met.
