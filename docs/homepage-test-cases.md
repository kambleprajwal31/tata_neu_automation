# Homepage Test Cases

Scope: `http://localhost:3000/` (local capture; `/home` returns 404 on local capture, root is homepage). Guest only. No login/logout/registration/auth flow. Login button click is verified only for navigation/response.

## High-level test cases

| ID | Title | Section | Priority |
|---|---|---|---|
| HOME-HL-001 | Homepage loads successfully | Main/Header | Critical |
| HOME-HL-002 | Header controls are displayed and behave correctly | Header | Critical |
| HOME-HL-003 | Side navigation is displayed and routes correctly | Navigation | High |
| HOME-HL-004 | Hero/category content is displayed | Hero/Main | High |
| HOME-HL-005 | Handpicked carousel controls work | Carousel | Medium |
| HOME-HL-006 | App download nudge behaves safely when present | Announcement/Nudge | Medium |
| HOME-HL-007 | Footer content and links are valid | Footer | High |
| HOME-HL-008 | Accessibility and keyboard basics | A11y | High |
| HOME-HL-009 | Network/console health | Network | High |

## Micro test cases

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-001 |
| Parent Test Case | HOME-HL-001 |
| Section | Main |
| Test Case Title | Homepage loads with expected title |
| Test Objective | Verify homepage document loads |
| Preconditions | Browser open, server running |
| Test Steps | 1. Navigate to `/` 2. Wait for h1 |
| Test Data | `homeData.url=/`, title in constants |
| Expected Result | Title matches expected homepage title and URL is `/` |
| Priority | Critical |
| Test Type | Smoke |
| Automation Status | Automatable |
| Locator Reference | `home.locators.heading` / `HomePage.heading` |

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-002 |
| Parent Test Case | HOME-HL-001 |
| Section | Main |
| Test Case Title | Single main landmark and single h1 |
| Test Objective | Verify core page structure |
| Preconditions | Homepage loaded |
| Test Steps | 1. Check main landmark 2. Check h1 count/text |
| Test Data | h1 text from `home.data.ts` |
| Expected Result | Exactly one `main`, one visible non-empty h1 with expected text |
| Priority | High |
| Test Type | UI/Smoke |
| Automation Status | Automatable |
| Locator Reference | `HomePage.mainLandmark`, `HomePage.heading` |

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-003 |
| Parent Test Case | HOME-HL-002 |
| Section | Header |
| Test Case Title | Logo button visible and named |
| Test Objective | Verify logo control |
| Preconditions | Homepage loaded |
| Test Steps | 1. Locate logo button in main/header area |
| Test Data | name=`Tata Neu` |
| Expected Result | Logo button visible and accessible name is `Tata Neu` |
| Priority | High |
| Test Type | UI |
| Automation Status | Automatable |
| Locator Reference | `home.locators.logoButton` |

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-004 |
| Parent Test Case | HOME-HL-002 |
| Section | Header |
| Test Case Title | Delivery location link visible and has href |
| Test Objective | Verify location entry |
| Preconditions | Homepage loaded |
| Test Steps | 1. Locate delivery location link |
| Test Data | href `/location-view-all` |
| Expected Result | Link visible, name starts with `Change delivery location`, href points to location selection |
| Priority | High |
| Test Type | UI/Navigation |
| Automation Status | Automatable |
| Locator Reference | `home.locators.deliveryLocationLink` |

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-005 |
| Parent Test Case | HOME-HL-002 |
| Section | Header |
| Test Case Title | Login button visible, enabled, clickable |
| Test Objective | Verify login entry behavior without auth |
| Preconditions | Homepage loaded, guest |
| Test Steps | 1. Assert Login/Sign Up visible 2. Assert enabled/clickable 3. Click 4. Verify navigation/landing response |
| Test Data | `/login` |
| Expected Result | Link visible/enabled; click navigates to login landing; login page shows "Login / Register", mobile input, Get OTP; no credentials entered |
| Priority | Critical |
| Test Type | Functional/Navigation |
| Automation Status | Automatable |
| Locator Reference | `home.locators.loginLink`, `LoginPage.*` |

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-006 |
| Parent Test Case | HOME-HL-002 |
| Section | Header |
| Test Case Title | Hamburger/Profile control visible and named |
| Test Objective | Verify menu control presence |
| Preconditions | Homepage loaded |
| Test Steps | 1. Locate Hamburger menu control |
| Test Data | name=`Hamburger menu` |
| Expected Result | Control visible with accessible name `Hamburger menu` |
| Priority | Medium |
| Test Type | UI |
| Automation Status | Automatable |
| Locator Reference | `home.locators.menuButton` |

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-007 |
| Parent Test Case | HOME-HL-003 |
| Section | Navigation |
| Test Case Title | Side nav items and targets present |
| Test Objective | Verify nav inventory |
| Preconditions | Homepage loaded |
| Test Steps | 1. Check nav container 2. Verify each item name/href |
| Test Data | `SIDE_NAV_ITEMS` |
| Expected Result | All 5 items visible with expected hrefs; bottom nav hidden on desktop |
| Priority | High |
| Test Type | Functional |
| Automation Status | Automatable |
| Locator Reference | `home.locators.sideNav` |

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-008 |
| Parent Test Case | HOME-HL-004 |
| Section | Hero/Main |
| Test Case Title | Hero category cards visible with destinations |
| Test Objective | Verify baseline hero cards |
| Preconditions | Homepage loaded |
| Test Steps | 1. Locate each hero card by name 2. Assert href |
| Test Data | `HERO_CARDS` |
| Expected Result | EXPLORE/NeuCard/Electronics/Finance/Hotel visible with expected paths |
| Priority | High |
| Test Type | Functional |
| Automation Status | Automatable |
| Locator Reference | `home.locators.heroCard()` |

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-009 |
| Parent Test Case | HOME-HL-005 |
| Section | Carousel |
| Test Case Title | Handpicked heading and controls visible |
| Test Objective | Verify carousel controls exist |
| Preconditions | Homepage loaded |
| Test Steps | 1. Locate heading 2. Locate prev/next buttons |
| Test Data | names from `home.data.ts` |
| Expected Result | "Handpicked for you" and prev/next controls visible |
| Priority | Medium |
| Test Type | UI |
| Automation Status | Automatable |
| Locator Reference | `home.locators.handpickedHeading/Next/Prev` |

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-010 |
| Parent Test Case | HOME-HL-005 |
| Section | Carousel |
| Test Case Title | Carousel next/previous are operable |
| Test Objective | Verify controls respond safely |
| Preconditions | Homepage loaded |
| Test Steps | 1. Click Next 2. Click Previous 3. Assert page stable |
| Test Data | none |
| Expected Result | Clicks succeed, controls remain visible, no navigation/error/critical 1P failure |
| Priority | Medium |
| Test Type | Functional |
| Automation Status | Automatable |
| Locator Reference | `home.locators.handpickedNext/Prev` |

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-011 |
| Parent Test Case | HOME-HL-006 |
| Section | Nudge |
| Test Case Title | Nudge closes when shown |
| Test Objective | Verify optional nudge dismissal |
| Preconditions | Homepage loaded, nudge may appear |
| Test Steps | 1. Detect nudge 2. Click close 3. Assert hidden |
| Test Data | none |
| Expected Result | If shown, nudge closes and header/nav remain usable; if absent, recorded as not-shown |
| Priority | Medium |
| Test Type | Functional |
| Automation Status | Automatable |
| Locator Reference | `home.locators.nudgeRoot/close` |

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-012 |
| Parent Test Case | HOME-HL-007 |
| Section | Footer |
| Test Case Title | Footer groups/links/copyright present |
| Test Objective | Verify footer inventory |
| Preconditions | Homepage loaded, scrolled |
| Test Steps | 1. Scroll to footer 2. Check groups/links/copyright |
| Test Data | `FOOTER_*` |
| Expected Result | All baseline groups/links present, count matches, copyright visible |
| Priority | High |
| Test Type | UI/Functional |
| Automation Status | Automatable |
| Locator Reference | `FooterComponent` |

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-013 |
| Parent Test Case | HOME-HL-008 |
| Section | Accessibility |
| Test Case Title | No critical/serious WCAG A/AA axe violations |
| Test Objective | Automated a11y scan |
| Preconditions | Homepage loaded |
| Test Steps | 1. Scroll page 2. Run axe WCAG 2.2 A/AA |
| Test Data | WCAG tags |
| Expected Result | No critical/serious violations |
| Priority | High |
| Test Type | Accessibility |
| Automation Status | Automatable |
| Locator Reference | page-level |

| Field | Value |
|---|---|
| Test Case ID | HOME-TC-014 |
| Parent Test Case | HOME-HL-009 |
| Section | Network |
| Test Case Title | No failed first-party resources / console/page errors |
| Test Objective | Runtime health |
| Preconditions | Homepage loaded |
| Test Steps | 1. Load and scroll 2. Inspect monitor |
| Test Data | none |
| Expected Result | No critical first-party request failures; no uncaught page errors; no console errors |
| Priority | High |
| Test Type | Smoke/Negative |
| Automation Status | Automatable |
| Locator Reference | `NetworkMonitor` |

## Excluded (by scope/risk)
- Login/logout/registration/OTP/auth flows (out of scope).
- Clicking external social/app links (third-party).
- Unconfirmed hamburger menu behavior beyond safe presence/name (would risk unknown state).
- Campaign tile content/order assertions (dynamic/CMS-driven).
- Visual pixel baselines (not stable yet).
## Change log — 2026-12-13 capture (verified via Playwright MCP on Edge)

| Field | Value |
|---|---|
| Test Case ID | HOME-NAV-004 |
| Parent Test Case | HOME-HL-003 |
| Section | Navigation |
| Test Case Title | Side navigation marks exactly one current page |
| Test Objective | Verify active-route semantics |
| Preconditions | Homepage loaded |
| Test Steps | 1. Navigate to `/` 2. Count `[aria-current="page"]` inside main navigation |
| Test Data | none |
| Expected Result | Exactly one current item, named "Home" |
| Priority | Medium |
| Test Type | UI/Accessibility |
| Automation Status | Automatable |
| Locator Reference | `homePage.sideNav.root.locator('[aria-current="page"]')` |

| Field | Value |
|---|---|
| Test Case ID | HOME-NUD-002 |
| Parent Test Case | HOME-HL-006 |
| Section | Announcement/Nudge |
| Test Case Title | Nudge reappears after reload (dismissal not persisted) |
| Test Objective | Document current dismissal behavior |
| Preconditions | Nudge shown |
| Test Steps | 1. Load without dismissing 2. Close nudge 3. Reload 4. Check banner |
| Test Data | none |
| Expected Result | Banner hidden after close, then visible again after reload; skip when nudge absent |
| Priority | Medium |
| Test Type | Functional/Negative |
| Automation Status | Automatable |
| Locator Reference | `homePage.appNudge` |

### Status changes for this capture
- `HOME-CAR-001/002` skip: "Handpicked for you" carousel is not present in the 2026-12-13 deployment; tests remain for when it returns.
- `HOME-NAV-002` and `HOME-CAT-002` skip destination rendering locally for routes absent from the capture; URL/origin is still asserted. Uncaptured routes: NeuCard, Offers, Electronics, Finance, Hotel.
- Local capture lacks router payloads (`*.data`) and lazy fonts; `network.criticalFailures` is asserted only against non-local targets.
- Hamburger drawer (`?dialog=hamburger`) remains excluded: the capture renders the app 404 shell for it.
