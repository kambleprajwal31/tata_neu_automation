# Manual test cases (desktop 1440×900, guest, production-safe)

All cases: Preconditions = fresh browser profile, no login, `BASE_URL` reachable. Final result of each case is the expected
result of its last step. Automation column = test ID in `tests/`.

| ID | Req | Title / steps | Expected | P | Negative scenario | Automation |
|---|---|---|---|---|---|---|
| HOME-SMK-001 | 001 | Open `/`. | Title is the baseline title; one `main`; exactly one non-empty h1. | P0 | Server error page → fail | `smoke.spec.ts` |
| HOME-SMK-002 | 002 | Look at the header. | Logo button, delivery-location link (→ `/location-view-all`) and Login / Sign Up link visible. | P0 | – | `smoke.spec.ts` |
| ~~HOME-SMK-003~~ | 003 | Removed: the login page and its tests are skipped by owner decision. | – | – | – | – |
| HOME-SMK-004 | 004 | Click the delivery location. Do not pick an address. | URL `/location-view-all`; "Select an address"; empty search box; guest sign-in prompt. Stop. | P0 | "Use my current location" is not used | `smoke.spec.ts` |
| HOME-SMK-005 | 012 | Load, scroll to footer, watch network. | No failed first-party document/script/style/image/API request. | P0 | Blocked CDN image must be reported (HOME-NET-003) | `smoke.spec.ts` |
| HOME-NAV-001 | 005 | Inspect the side navigation. | Home, More, Tata Neu Rewards, NeuCard, Offers present with baseline targets; bottom navigation hidden. | P1 | Missing item → fail | `homepage.spec.ts` |
| HOME-NAV-002/003 | 005 | Click each item; return with Home. | URL path matches; same origin; title present; app error screen absent. | P1 | Error screen → fail | `homepage.spec.ts` |
| HOME-CAT-001/002 | 007 | Verify and click each baseline hero card (EXPLORE, NeuCard, Electronics, Finance, Hotel). | Visible, correct href; click lands on same-origin destination. | P1 | Campaign tiles are excluded by design | `homepage.spec.ts` |
| HOME-FTR-001/002 | 009 | Scroll to footer; verify 28 links; click Help & Support and Privacy Policy. | Baseline groups/links/hrefs, external links by href prefix only, copyright `© Copyright <year>`. | P1 | An extra or missing link → fail | `homepage.spec.ts` |
| HOME-NUD-001 | 008 | If the app nudge is shown, close it. | Nudge removed; header and side nav still usable. Reload may show it again (not a requirement). | P2 | Not shown → recorded, no failure | `homepage.spec.ts` |
| HOME-RSP-001 | 010 | At 1440×900 check layout. | Side nav inside viewport, bottom nav hidden, no horizontal overflow. | P1 | – | `homepage.spec.ts` |
| HOME-NET-002 | 012 | Block analytics hosts, load page. | Analytics requests blocked ≥1; page usable; no first-party failure. | P1 | – | `network.spec.ts` |
| HOME-NET-003 | 012 | Fail all `ik.imagekit.io` requests. | Monitor reports URL (no query), type `image`, reason, step. | P1 | Proves the monitor can fail | `network.spec.ts` |
| HOME-DSC-001 | 007/009/010 | Scroll top→bottom, inventory every interactive element, repeat after closing the nudge. | Every element has a status; unclassified = 0; baseline elements each found once. Writes `artifacts/`. | P1 | New unknown control → fail | `homepage.discovery.spec.ts` |
| HOME-LNK-001 | 009 | Validate every visible link in the DOM. | Non-empty href, not `#`/`javascript:`, https, known host, safe `rel` for `_blank`, has a name. | P2 | – | `homepage.links.spec.ts` |
| HOME-A11Y-001 | 011 | axe, WCAG 2.2 A/AA. | No critical/serious violations. | P1 | – | `homepage.accessibility.spec.ts` |
| HOME-A11Y-002 | 011 | Structure checks. | One h1, no skipped heading levels, no duplicate ids, every img has `alt`. | P2 | – | same |
| HOME-A11Y-003 | 011 | Accessible names. | Login, location, side-nav named; nudge close button named close/dismiss when shown. | P1 | – | same |
| HOME-A11Y-004/005 | 011 | Tab to the delivery-location link (focus indicator changes, Enter opens the address page); Tab through side nav. | Reachable, visible focus, in order. | P1 | – | same |
| HOME-A11Y-006 | 008 | Focus the nudge close button, press Enter (when shown). | Nudge closes. | P2 | – | same |

Manual-only: profile/hamburger button behaviour (unnamed, not confirmed), logo destination, carousel behaviour, hover/tooltips,
external destinations (third parties are never opened), slow-network and visual checks, screen-reader review, colour contrast beyond axe.
