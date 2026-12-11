# QA strategy – Tata Neu homepage (desktop, guest)

Evidence classes: **CONFIRMED_RUNTIME** (observed live, Chromium 1440×900, 2026-11-30), **CONFIRMED_HTML** (none supplied),
**CONFIRMED_REQUIREMENT** (user scope decisions), **RECOMMENDATION**, **REQUIRES_CONFIRMATION**.

## Scope decisions (CONFIRMED_REQUIREMENT)
Desktop only. Guest only. Login page: skipped by owner decision (2026-12-01); the header Login / Sign Up control is only asserted visible and named. Location: open the address page, assert, stop.
Every baseline side-nav item, hero card and footer link must exist. App nudge is optional: close it if shown.
Excluded: OTP, real login, payment, loan/card/insurance submissions, any data change.

## Requirement traceability

| Req | Requirement | Tests | Status |
|---|---|---|---|
| REQ-HOME-001 | Guest loads homepage | HOME-SMK-001 | Automated |
| REQ-HOME-002 | Header controls | HOME-SMK-002 | Automated (logo destination REQUIRES_CONFIRMATION) |
| REQ-HOME-003 | Login navigation | – | Skipped by owner decision (2026-12-01) |
| REQ-HOME-004 | Delivery-location navigation | HOME-SMK-004 | Automated |
| REQ-HOME-005 | Desktop side navigation | HOME-NAV-001/002/003 | Automated |
| REQ-HOME-006 | Mobile bottom navigation | – | Deferred (future scope); hidden on desktop asserted in HOME-NAV-001 |
| REQ-HOME-007 | Category cards | HOME-CAT-001/002 | Automated (baseline cards only) |
| REQ-HOME-008 | App nudge | HOME-NUD-001, HOME-A11Y-006 | Automated (optional widget) |
| REQ-HOME-009 | Footer | HOME-FTR-001/002, HOME-LNK-001 | Automated |
| REQ-HOME-010 | Responsive (desktop only) | HOME-RSP-001, HOME-DSC-001 | Automated |
| REQ-HOME-011 | Basic accessibility | HOME-A11Y-001…006 | Automated checks only; not a compliance claim |
| REQ-HOME-012 | Critical first-party network failures | HOME-SMK-005, HOME-NET-002/003 | Automated |
| REQ-HOME-013 | Production safety | `lint:patterns`, no input/submit steps in any test | Enforced by review + guard |
| REQ-HOME-014/015 | BASE_URL, browsers | `playwright.config.ts` | Automated |

## Test strategy summary

| Area | Tool | Suite | Production safe |
|---|---|---|---|
| Smoke (P0) | Playwright | `@smoke` | Yes |
| Navigation / functional (P1) | Playwright | `@regression` | Yes (navigation only) |
| Negative / resilience (analytics blocked, first-party image failure) | Playwright routing | `@regression` | Yes (aborts requests in the test browser only) |
| Accessibility | axe-core + keyboard tests | `@accessibility` | Yes |
| Cross-browser | Firefox, WebKit | `@cross-browser` subset | Yes |
| Link hygiene (DOM) | inventory + validator | `@regression` | Yes |
| Visual regression | not implemented | – | Hero/banners are dynamic; candidate later: footer text block with masks |
| Performance, load, security scans, analytics payloads, localisation | not covered | – | Need separate tooling/approval |

Dynamic content handling: location label (IP-driven), hero/campaign tiles, h1 copy, nudge presence, copyright year, feature
flags (LaunchDarkly). Required elements are asserted unconditionally; only the nudge is conditional (genuinely optional).

## Observed discrepancy between sources
The POM-generator output (user supplied) lists extra campaign tiles (credit-card discovery, finance tiles, spotlight banners) and a
`Download` button. In the runtime inventory the tiles exist but are hidden at 1440×900 (classified OUT_OF_SCOPE with a reason) and no
`Download` button was found. Tile sets are campaign/location dependent. Runtime behaviour is used for tests.

## Release gates (recommendation)
100% P0 smoke on first run; no open Sev-1/Sev-2 without acceptance; no test passing only on retry (enforced by `failOnFlakyTests` in CI);
critical/serious axe findings reviewed; evidence uploaded; traceability updated.

## Maintenance
Review locators on every UI release; ownership per spec file; flaky tests get a defect, not a skip; quarantine only with an owner and
an expiry date; update Playwright and axe monthly via a PR that runs the full suite; track pass rate, first-run pass rate, retry rate, MTTR.
