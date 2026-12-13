# Loyalty Page Test Cases (local capture baseline)

Scope: `http://localhost:3000/loyalty` only. No auth flow. Login click = visibility/enabled/click + navigation response only.

## High-level
| ID | Section | Title | Priority | Type |
|---|---|---|---|---|
| LOY-HL-001 | Page | Loyalty page loads | Critical | Smoke |
| LOY-HL-002 | Header | Header controls behave correctly | High | Functional/UI |
| LOY-HL-003 | Navigation | Side navigation works | High | Navigation |
| LOY-HL-004 | Main | Loyalty banner/content images render | High | Functional/UI |
| LOY-HL-005 | Footer | Footer present with legal text | Medium | UI |

## Micro cases
| Test Case ID | Parent | Section | Title | Objective | Preconditions | Steps | Test Data | Expected Result | Priority | Type | Automation | Locator Ref |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| LOY-SMK-001 | LOY-HL-001 | Page | Loyalty page loads and shows core structure | Verify page opens and core landmarks render | Server running on localhost:3000 | 1. Open /loyalty 2. Wait for main | /loyalty | URL is /loyalty; main visible; side nav visible; footer visible | Critical | Smoke | Automatable | `locators/loyalty.locators.ts` main/sideNav/footer |
| LOY-HDR-001 | LOY-HL-002 | Header | Header controls visible and login responds (no auth) | Verify header controls and login click response only | On loyalty page | 1. Assert logo/location/menu/search/login visible 2. Assert login enabled+href 3. Click login 4. Observe response |  | Logo accessible name Tata Neu; location href /location-view-all; menu+search+login visible; login href contains /login and redirectUrl=%2Floyalty; click keeps same origin and lands on /login or same-origin fallback (/loyalty) | High | Functional/Navigation | Automatable | loyalty.locators logoButton/deliveryLocationLink/menuButton/searchButton/loginLink |
| LOY-NAV-001 | LOY-HL-003 | Navigation | Side nav exposes expected items and Tata Neu Rewards is current | Verify nav items and current page | On loyalty page | 1. Check each nav item visible/href 2. Check Tata Neu Rewards aria-current | LOYALTY_SIDE_NAV | All 5 items visible with expected hrefs; Tata Neu Rewards has aria-current=page | High | Functional | Automatable | loyalty.locators sideNavItem |
| LOY-SRC-001 | LOY-HL-004 | Main | Loyalty banner images render and load | Verify hero/loyalty banner is rendered and decoded | On loyalty page | 1. Locate visible loyalty banner 2. Assert visible 3. Assert complete && naturalWidth>0 | `main img[src*="SiteOperations/Loyalty"]` | At least one visible banner image present and fully loaded | High | UI/Functional | Automatable | loyalty.locators bannerImages (self-heal: visible-src -> any loyalty src) |
| LOY-SRC-002 | LOY-HL-004 | Main | CMS content images render and load | Verify CMS benefit images are rendered and decoded | On loyalty page | 1. Locate first visible sanity image 2. Assert visible 3. Assert loaded | `main img[src*="sanity"]` (5 in DOM) | At least one visible CMS image present and fully loaded | High | UI/Functional | Automatable | loyalty.locators contentImages |
| LOY-FTR-001 | LOY-HL-005 | Footer | Footer is visible and shows the copyright | Verify footer render + legal text | On loyalty page | 1. Scroll to footer 2. Assert visible 3. Assert copyright text | `footer`, `/All Rights Reserved/i` | Footer visible; copyright text matches | Medium | UI | Automatable | loyalty.locators footer/copyright |

## Excluded / not automated
- Full auth/login form submission/OTP (out of scope).
- Search submit/dialog (button present; click collapses input with no dialog locally - not verifiable offline; only visibility asserted).
- Hamburger menu open/side-drawer content (not fully verified; only visibility asserted).
- Content copy/text assertions (page content is image-only; images have empty `alt`, so no semantic text exists to assert).
- Exact image counts (mobile/desktop duplicates; asserts "at least one visible + loaded" instead of a brittle count).
- Empty `h1` / empty document `title` / missing image `alt` (documented as accessibility gaps in analysis, not asserted as product expectations).
- Footer full link inventory (already covered by existing footer tests; loyalty asserts presence + copyright only).
