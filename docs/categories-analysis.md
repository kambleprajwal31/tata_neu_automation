# Categories Page Analysis (local capture)

Source: `tataneu-local/site/www.tataneu.com/categories` (captured). Live: `http://localhost:3000/categories` (manifest-served by `tataneu-local/server.mjs`). Baseline: 2026-05, desktop 1440x900.

## Scope / constraints
- Categories page only. No login/logout/registration/auth-flow tests. Login link: visible/enabled/click + navigation response only.
- No app source changes; no invented elements/expectations.

## Section inventory
| Section | Exists | Purpose | Important elements | Evidence | Static/Dynamic | Browser verify |
|---|---|---|---|---|---|---|
| Header | Yes | Branding/location/account/menu | Tata Neu logo button, delivery-location link, Login/Sign Up link, Hamburger menu | `button aria-label="Tata Neu"`, `a aria-label="Change delivery location..." href=/location-view-all`, `a aria-label="Login / Sign Up" href=/login?redirectUrl=%2Fcategories`, `button aria-label="Hamburger menu"` | Dynamic shell | Yes |
| Main nav | Yes | Primary navigation | Home/More/Tata Neu Rewards/NeuCard/Offers links; More is current | `<nav aria-label="Main navigation">`, `aria-current="page"` on More | Dynamic | Yes |
| Main/category grid | Yes | Category discovery | Section h2 headings + category cards as links with `aria-label` | h2: Top picks/Daily/Electronics/Travel/Fashion & Lifestyle/Cards & Loans/Investments and Insurance/Payments/Do More with Neu (desktop+mobile duplicates in DOM) | Dynamic/CMS | Yes |
| Footer | Yes | Global links/legal | Category/service/about/help links + copyright | `<footer>`, `All Rights Reserved` text, many links | Dynamic | Yes |
| Login button (behavior) | Yes | Entry to login | Link visible/enabled/clickable; nav response only | `/login?redirectUrl=%2Fcategories` | Dynamic | Yes |

Not present/ambiguous on this capture: visible page H1 (count 0), visible search textbox by role/name (DOM has inputs but no accessible Search role/name in live probe), app download nudge, announcement bar, hero carousel, forms with meaningful submit flow.

## Element inventory (key)
| Element | Section | Tag | Text/label | Purpose | Interactive | Test |
|---|---|---|---|---|---|---|
| Tata Neu logo | Header | button | Tata Neu | Brand/home action | Yes (click observed -> /home) | Yes |
| Change delivery location | Header | a | Change delivery location - Mumbai | Location selector | Yes | Yes |
| Login / Sign Up | Header | a | Login / Sign Up | Login landing nav only | Yes | Yes |
| Hamburger menu | Header | button | Hamburger menu | Menu open | Yes (visibility) | Yes (visible/named) |
| Main navigation | Nav | nav/a | Home/More/... | Route nav | Yes | Yes |
| Section headings | Main | h2 | Top picks etc. | Group labels | No | Yes (smoke/visibility) |
| Category cards | Main | a | aria-label per card | Destination nav | Yes | Yes (sample) |
| Footer | Footer | footer/a | links/copyright | Global nav/legal | mixed | Smoke only (covered by shared footer tests elsewhere) |

## Locator strategy (preferred)
- Logo: `getByRole('button',{name:'Tata Neu',exact:true})` (scoped to main) — stable.
- Delivery location: `getByRole('link',{name:/^Change delivery location/}).first()` — text includes city (dynamic).
- Login: `getByRole('link',{name:'Login / Sign Up',exact:true}).first()` — duplicate in DOM; use first/visible.
- Menu: `getByRole('button',{name:'Hamburger menu',exact:true})`.
- Nav: `getByRole('navigation',{name:'Main navigation',exact:true})` + `getByRole('link',{name,exact:true})`.
- Section heading: `main.getByRole('heading',{name,exact:true}).first()` (desktop/mobile duplicates).
- Category card: `main.getByRole('link',{name,exact:true}).first()` (some names repeat in footer like Hotels/Flights/Personal Loan/Bonds etc.; scope to main).
- Footer: `locator('footer')` (existing project pattern).

## Dynamic/runtime notes
- React SPA; content rendered client-side from captured route/manifest data.
- H2 headings duplicated (mobile/desktop variants) — use `.first()` or visibility filter.
- Some links resolve to absolute `www.tataneu.com` in capture but local server rewrites to localhost on navigation.
- Login click on local capture may stay on `/categories` (no `/login` capture; SPA route not fully available) — observed; test allows same-origin fallback.
- Live probe showed console/CORS/resource errors from blocked third-party calls and a widget TypeError in capture context; not app-source-fixable here.

## Risks / ambiguities
- No stable `data-testid` on these elements (do not invent).
- Category card destinations include external/SWT URLs; only same-origin representative card clicked.
- Footer exact full inventory already covered by homepage footer tests; categories smoke asserts footer presence/copyright only.
