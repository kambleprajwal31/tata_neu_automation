# Loyalty Page Analysis (local capture)

Source: `tataneu-local/site/www.tataneu.com/loyalty` + `tataneu-local/site/loyalty.png`. Live probe: `http://localhost:3000/loyalty` (manifest-served by `tataneu-local/server.mjs`). Baseline: desktop 1440x900.

## Scope / constraints
- Loyalty page only. No login/logout/registration/auth-flow tests. Login link: visible/enabled/click + navigation response only.
- No app source changes; no invented elements/expectations.
- Route API (`POST api.tatadigital.com/api/content-service/v1/route#/neupass/web`) is captured and replayed by the local server, so the page renders its content offline.

## Section inventory
| Section | Exists | Purpose | Important elements | Evidence | Static/Dynamic | Browser verify |
|---|---|---|---|---|---|---|
| Header | Yes | Branding/location/account/menu | Tata Neu logo button, delivery-location link, Login/Sign Up link, Hamburger menu, Search control | `button` named `Tata Neu` (outside `<main>`), `a aria-label="Change delivery location - <city>" href=/location-view-all`, `a "Login / Sign Up" href=/login?redirectUrl=%2Floyalty`, `button "Hamburger menu"`, `button "Search for"` | Dynamic shell | Yes |
| Main nav | Yes | Primary navigation | Home/More/Tata Neu Rewards/NeuCard/Offers; Tata Neu Rewards is current | `<nav aria-label="Main navigation">`; `aria-current="page"` on Tata Neu Rewards (href=/loyalty) | Dynamic | Yes |
| App bar (in main) | Yes | Page title card | 1 `h1` (empty text), card with `shadow-card-highlight` | `<main><h1></h1>...` | Dynamic | Yes (presence only) |
| Loyalty content | Yes | Rewards content | Banner images (2 in DOM, 1 visible desktop) + 5 CMS content images; all `alt=""` | `main img[src*="SiteOperations/Loyalty"]`, `main img[src*="sanity"]` | CMS/dynamic | Yes (rendered + loaded) |
| Footer | Yes | Global links/legal | 28 links, `© Copyright 2026. All Rights Reserved` | `<footer>` nested inside `<main>` | Dynamic | Yes |

Not present on this capture: any loyalty body text/copy, any link/button inside the content area outside the footer, captioned/alt-named banner images, a non-empty `h1`, a `title` (document title empty), working search overlay/dialog.

## Element inventory (key)
| Element | Section | Tag | Text/label | Purpose | Interactive | Test |
|---|---|---|---|---|---|---|
| Tata Neu logo | Header | button | Tata Neu | Brand action | Yes | Yes (visible + accessible name) |
| Change delivery location | Header | a | Change delivery location - <city> | Location selector | Yes | Yes (visible + href) |
| Login / Sign Up | Header | a | Login / Sign Up | Login landing nav only | Yes | Yes (visible/enabled/href + click response) |
| Hamburger menu | Header | button | Hamburger menu | Menu open | Yes | Yes (visible) |
| Search control | Header | button | Search for | Opens/focuses search | Yes | Yes (visible only; submit not verifiable) |
| Main navigation | Nav | nav/a | Home/More/... | Route nav | Yes | Yes (items + current) |
| Loyalty banner | Main | img | (no alt) | Hero banner | No | Yes (visible + loaded) |
| CMS content images | Main | img | (no alt) | Benefit cards | No | Yes (visible + loaded) |
| Footer | Footer | footer | links/copyright | Global nav/legal | mixed | Yes (presence + copyright) |

## Locator strategy (preferred)
- Logo: `getByRole('button',{name:'Tata Neu',exact:true}).first()` - page level; the logo is **outside** `<main>` on this page (header component scoped to main returns 0).
- Search: `getByRole('button',{name:'Search for',exact:true}).first()` (two matches: desktop trigger + input wrapper; first is visible trigger).
- Delivery location: `getByRole('link',{name:/^Change delivery location/}).first()` (city is dynamic).
- Login: `getByRole('link',{name:'Login / Sign Up',exact:true}).first()`.
- Nav: `getByRole('navigation',{name:'Main navigation',exact:true})` + link by exact name.
- Loyalty banner: `main.locator('img[src*="SiteOperations/Loyalty"]')` (no alt/semantic alternative exists) + visible filter.
- CMS content: `main.locator('img[src*="sanity"]')`.
- Footer: `locator('footer')` + `getByText(/All Rights Reserved/i)`.

## Dynamic/runtime notes
- React SPA; content comes from the captured route response; fully offline once served.
- Banner images duplicated (mobile/desktop variants) - 2 in DOM, 1 visible at 1440x900.
- Logo not inside `<main>`; `HeaderComponent` (main-scoped) cannot be reused here - used page-level locator.
- Login click on local capture stays on `/loyalty` (no `/login` capture; SPA cannot route) - test allows same-origin fallback.
- Clicking `Search for` closes/collapses the input and does not open a dialog locally; search submit intentionally not asserted.
- Footer is nested inside `<main>` (same as homepage/categories), so it is not a contentinfo landmark.
- Console errors are third-party only: CORS to `rs.tataneu.com` + `ERR_CONNECTION_REFUSED` to a local `_bm` endpoint.

## Risks / ambiguities
- Content area exposes no text or interactive elements; assertions are limited to image rendering/loading by CSS src prefix. A copy/markup change upstream would weaken these locators (documented, not auto-healable further without alt text).
- Accessibility gaps (documented, not fixed): empty `h1`, empty document title, all banner images `alt=""`, search textbox has no accessible name/role, logo lacks `aria-label` (accessible name comes from text).
- `h1`/`title` emptiness may be capture-specific (CMS content delayed) - do not assert emptiness as a product expectation.
- Real production layout parity not verified (production throttles automated traffic per README).
