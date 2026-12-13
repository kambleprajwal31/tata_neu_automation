# Categories Page Test Cases (local capture baseline 2026-05)

Scope: `http://localhost:3000/categories` only. No auth flow. Login click = visibility/enabled/click + navigation response only.

## High-level
| ID | Section | Title | Priority | Type |
|---|---|---|---|---|
| CAT-HL-001 | Page | Categories page loads | Critical | Smoke |
| CAT-HL-002 | Header | Header controls behave correctly | High | Functional/UI |
| CAT-HL-003 | Navigation | Side navigation works | High | Navigation |
| CAT-HL-004 | Main | Category sections/cards exposed | High | Functional/UI |
| CAT-HL-005 | Card nav | Representative card navigates | Medium | Navigation |

## Micro cases
| Test Case ID | Parent | Section | Title | Objective | Preconditions | Steps | Test Data | Expected Result | Priority | Type | Automation | Locator Ref |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| CAT-SMK-001 | CAT-HL-001 | Page | Categories page loads and shows core structure | Verify page opens and core landmarks render | Server running on localhost:3000 | 1. Open /categories 2. Wait for main | /categories | URL is /categories; main visible; side nav visible; footer visible | Critical | Smoke | Automatable | `locators/category.locators.ts` main/sideNav/footer |
| CAT-HDR-001 | CAT-HL-002 | Header | Header controls visible and login responds (no auth) | Verify header controls and login click response only | On categories page | 1. Assert logo/location/menu/login visible 2. Assert login enabled+href 3. Click login 4. Observe response |  | Logo/location/menu/login visible; login href contains /login; click keeps same origin and lands on /login or safe captured fallback (/categories or /) | High | Functional/Navigation | Automatable | category.locators logo/deliveryLocationLink/menuButton/loginLink |
| CAT-NAV-001 | CAT-HL-003 | Navigation | Side nav exposes expected items and More current | Verify nav items and current page | On categories page | 1. Check each nav item visible/href 2. Check More aria-current | CATEGORY_SIDE_NAV | All 5 items visible with expected hrefs; More has aria-current=page | High | Functional | Automatable | category.locators sideNavItem |
| CAT-NAV-002 | CAT-HL-003 | Navigation | Side nav Home returns to homepage | Verify Home navigation | On categories page | 1. Click Home 2. Assert URL |  | URL becomes / (home) | High | Navigation | Automatable | category.locators sideNavItem |
| CAT-SEC-001 | CAT-HL-004 | Main | Category sections and key cards visible | Verify key sections/cards render | On categories page | 1. For each section assert heading 2. Assert key card visible/href | CATEGORY_SECTIONS | Section headings and selected cards visible with expected href patterns | High | UI/Functional | Automatable | category.locators sectionHeading/categoryCard |
| CAT-CARD-001 | CAT-HL-005 | Main | Representative category card opens destination | Verify a real card navigates | On categories page | 1. Click Mobiles card 2. Assert URL/landing | Mobiles | URL matches /native-electronics/slp/mobiles; same-origin landing | Medium | Navigation | Automatable | category.locators categoryCard |

## Excluded / not automated
- Full auth/login form submission/OTP (out of scope).
- Clicking external/SWT destinations (third-party/captured SWTs; unsafe/unreliable in local capture).
- Search submit behavior (no accessible search textbox exposed in live capture).
- Hamburger menu open/side-drawer content (behavior not fully verified; only visibility/naming asserted).
- Footer full link inventory (already covered by existing homepage footer suite; categories asserts footer presence).
- Every one of 40+ category cards (redundant; representative coverage + key section/cards).
