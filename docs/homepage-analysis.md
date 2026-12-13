# Homepage Analysis (`tataneulocalfile.txt` + live `http://localhost:3000/`)

Scope: homepage only. Sources: `tataneulocalfile.txt` (captured DOM/HTML, 339,381 chars) and live local capture at `http://localhost:3000/` (root serves homepage; `/home` returns 404 on local capture). No app source changed.

## 1. Section inventory

| Section | Exists | Purpose | Important child elements | HTML evidence | Static/Dynamic | Runtime verification |
|---|---|---|---|---|---|---|
| Header | Yes | Branding, location, account/menu entry | Logo button "Tata Neu", delivery-location link, Login/Sign Up link, Hamburger/Profile control | `<main>` contains top controls; `aria-label="Change delivery location..."`, `aria-label="Login / Sign Up"`, button `aria-label="Hamburger menu"` | Static shell + dynamic location text | Yes |
| Navigation (desktop side nav) | Yes | Primary section navigation | Links: Home, More, Tata Neu Rewards, NeuCard, Offers | `<nav aria-label="Main navigation">`, `data-testid="neu-icon-navHomeDefault"` etc. | Static | Yes |
| Announcement / app-download nudge | Yes (optional) | Prompts app download | Banner region, QR image, "Download Tata Neu" text, close button (icon) | `role="banner" aria-label="App download nudge" id="download-app-nudge"`, `data-testid="neu-icon-close"` | Dynamic/CMS-driven (may be absent) | Yes |
| Main content / hero | Yes | Primary homepage message and category entry | H1, hero/category cards (EXPLORE, NeuCard, Electronics, Finance, Hotel) | `<h1 ...>The power of the Tata ecosystem, unified through one app.</h1>`; links with aria-labels `EXPLORE`, `NeuCard`, `Electronics`, `Finance`, `Hotel` | Dynamic content | Yes |
| Handpicked carousel | Yes | Promotional carousel | Heading "Handpicked for you", prev/next buttons, slides/links | `Handpicked for you` text; `aria-roledescription="carousel"`, `aria-label="Previous/Next slide in Handpicked for you"`, `aria-live="polite"` | Dynamic/CMS-driven | Yes |
| Search | No visible homepage search UI | N/A on homepage DOM | JSON-LD mentions SearchAction only | `potentialAction SearchAction target .../search?q=` in JSON-LD; no visible search input/button in captured DOM | N/A | Confirmed absent |
| Forms/input fields | No (homepage) | N/A | none | No homepage form/input besides hidden/framework nodes; login input exists on /login page only | N/A | Yes |
| Product/service sections/cards | Yes | Category/service promos | Hero cards + campaign tiles (finance/creditcard/banner, hotels srp, billpayment etc.) | anchor list with hrefs under main | Dynamic/CMS-driven | Yes (baseline only) |
| Sidebar | Desktop side nav only | Same as navigation | see nav | `<nav aria-label="Main navigation">` | Static | Yes |
| Modals/popups | Nudge banner only; no modal dialog observed | App download prompt | close button | banner only; no `role="dialog"` observed | Dynamic | Yes |
| Dynamic content | Yes | Personalised/campaign tiles | carousel slides, campaign links | carousel + many UTM/campaign hrefs | Dynamic | Yes |
| Footer | Yes | Category/service/about/social/download links + copyright | h2 groups, links, external social/app links, copyright text | `<footer>`, h2 Categories/Services/About Us/Follow Us On/Download Tata Neu, copyright `© ...` | Mostly static | Yes |
| Login button (behaviour only) | Yes (link styled as button/entry) | Entry to login | "Login / Sign Up" link | `aria-label="Login / Sign Up" href="/login"` | Static | Yes (no auth flow) |
| Error/empty states | Not present in normal load | N/A | "There was an error!" used as negative check | none observed | N/A | Negative assertion only |

## 2. Element inventory (grouped)

### Header
| Element | Tag | Text/label | Purpose | Interactive | Dynamic | Test |
|---|---|---|---|---|---|---|
| Logo button | button | Tata Neu | Brand/home control | Yes | No | Yes |
| Delivery location link | a | Change delivery location - <city> | Open location selector | Yes | City dynamic | Yes |
| Login / Sign Up | a | Login / Sign Up | Open login landing | Yes | No | Yes (no auth) |
| Hamburger/Profile menu | div/button-like | Hamburger menu / Profile image | Account/menu entry | Yes (clickable) | State dynamic | Yes (safe checks only) |

### Side navigation
| Element | Tag | Text/label | Purpose | Interactive | Dynamic | Test |
|---|---|---|---|---|---|---|
| Home | a | Home | Go home | Yes | No | Yes |
| More | a | More | Categories | Yes | No | Yes |
| Tata Neu Rewards | a | Tata Neu Rewards | NeuPass | Yes | No | Yes |
| NeuCard | a | NeuCard | Credit card page | Yes | No | Yes |
| Offers | a | Offers | Offers zone | Yes | No | Yes |

### App nudge (optional)
| Element | Tag | Text/label | Purpose | Interactive | Dynamic | Test |
|---|---|---|---|---|---|---|
| Nudge banner | div[role=banner] | App download nudge | Container | No | Yes | Yes |
| Close button | button | Icon Button (accessible name) / close icon | Dismiss nudge | Yes | Yes | Yes |
| QR image | img | (image) | Download QR | No | Yes | Yes |
| Download text | text | Download Tata Neu | Prompt | No | Yes | Yes |

### Hero / Handpicked
| Element | Tag | Text/label | Purpose | Interactive | Dynamic | Test |
|---|---|---|---|---|---|---|
| H1 | h1 | The power of the Tata ecosystem, unified through one app. | Main heading | No | No | Yes |
| Hero cards | a | EXPLORE/NeuCard/Electronics/Finance/Hotel | Category entry | Yes | Partly | Yes |
| Handpicked heading | span/text | Handpicked for you | Section label | No | No | Yes |
| Previous slide | button | Previous slide in Handpicked for you | Carousel prev | Yes | No | Yes |
| Next slide | button | Next slide in Handpicked for you | Carousel next | Yes | No | Yes |
| Carousel region | div | aria-roledescription=carousel | Carousel container | No | Yes | Light check |

### Footer
| Element | Tag | Text/label | Purpose | Interactive | Dynamic | Test |
|---|---|---|---|---|---|---|
| Group headings | h2 | Categories/Services/About Us/Follow Us On/Download Tata Neu | Structure | No | No | Yes |
| Internal links | a | Hotels..Credit Score/Help & Support/Offer T&Cs/Legal/Privacy Policy/Terms & Conditions | Navigation | Yes | Mostly static | Yes |
| External social/app links | a | URL-labeled links | External destinations | Yes | Static | href/rel check only |
| Copyright | text | © 2026 ... | Legal | No | Year may change | Yes (pattern) |

## 3. Tag/attribute inventory (locator-relevant)

| Attribute | Observed use | Locator value |
|---|---|---|
| `role` | banner/img/navigation/carousel semantics | Strong for nav/banner/role queries |
| `aria-label` | nav, links, buttons, location, nudge, carousel controls | Strong when stable |
| `data-testid` | icons (`neu-icon-*`), nav items, nudge close icon | Useful as fallback/child anchor |
| `href` | links | Strong for destination assertions |
| `alt` | images (where present) | Accessibility check |
| `id` | `download-app-nudge`, carousel id | Useful but carousel id looks generated (`_R_...`) |
| `aria-roledescription` | carousel | Semantic hint |
| `aria-live` | carousel polite | Accessibility hint |

No `data-testid` on business controls except icon/nav-item markers; no `name`/`placeholder` on homepage search (no search). `aria-label="Icon Button"` on nudge close is weak/misleading (known a11y issue).

## 4. Locator opportunities (preferred)

| Element | Primary locator | Fallback | Risk |
|---|---|---|---|
| Logo | `getByRole('main').getByRole('button',{name:'Tata Neu',exact:true})` | `locator('main button').filter({hasText:'Tata Neu'})` | Low |
| Location | `getByRole('link',{name:/^Change delivery location/})` | `locator('a[href*="/location-view-all"]')` | Low |
| Login | `getByRole('link',{name:'Login / Sign Up',exact:true})` | `locator('a[href="/login"]')` | Low |
| Hamburger | `getByRole('button',{name:'Hamburger menu',exact:true})` | `[aria-label="Hamburger menu"]` | Medium (behavior unknown) |
| Side nav | `getByRole('navigation',{name:'Main navigation',exact:true})` | `nav[aria-label="Main navigation"]` | Low |
| Nav item | `sideNav.getByRole('link',{name,exact:true})` | href match | Low |
| Nudge | `getByRole('banner',{name:'App download nudge',exact:true})` | `#download-app-nudge` | Dynamic presence |
| Nudge close | button inside nudge (`filter has testid neu-icon-close`) | banner `getByRole('button')` | Accessible name is poor |
| H1 | `getByRole('heading',{level:1})` | `main h1` | Low |
| Carousel next/prev | `getByRole('button',{name:'Next/Previous slide in Handpicked for you',exact:true})` | aria-label CSS | Low |
| Footer | `locator('footer')` | text copyright | Low |
| Footer links | `footer.getByRole('link',{name,exact:true})` | href prefix for external | External names are URLs |

## 5. Dynamic/runtime observations
- App is React/Next-style client app; DOM can hydrate after load.
- Nudge is CMS-driven and may or may not appear.
- Carousel slides/campaign tiles are dynamic; only controls/heading are stable.
- Delivery location city text is dynamic.
- Footer copyright year can change.
- `/home` path 404 on local capture; homepage root `/` is the working URL.

## 6. Missing/ambiguous
- Logo button click destination/behavior not confirmed.
- Hamburger/Profile menu open behavior not confirmed.
- Nudge close button accessible name is "Icon Button" (defect/a11y issue, guarded by HOME-A11Y-003).
- Location link accessible name omits visible city ("…- Borabazar Precinct" vs visible "Borabazar Precinct Mumbai") → axe `label-content-name-mismatch` serious (guarded by HOME-A11Y-001).
- No visible homepage search field despite JSON-LD SearchAction.
- Exact campaign tile count/order unstable.

## 7. Automation challenges
- Production throttles automation (known); local capture used for stable runs.
- Nudge presence is optional; tests must record both outcomes.
- Dynamic carousel content: assert controls, not slide content.
- External links must not be opened.
- No login flow allowed; login only as landing navigation.

## 8. Capture delta (re-captured 2026-12-13, verified interactively via Playwright MCP on Edge)
- Deployment now renders the guest marketing variant: "Handpicked for you" carousel is absent (`HOME-CAR-*` tests skip when the heading is not visible).
- Side nav "Tata Neu Rewards" now targets `/loyalty` (was `/neupass`); hero EXPLORE card too.
- Exactly one side-nav item carries `aria-current="page"`: Home (asserted in `HOME-NAV-004`).
- Nudge close removes it from the DOM, but dismissal is **not persisted**: it reappears after reload (asserted in `HOME-NUD-002`).
- Hamburger opens `?dialog=hamburger`; the drawer route is not part of the capture and the SPA renders its 404 shell locally, so drawer content is unverified.
- Default location shown without a geolocation prompt: Borabazar Precinct, Mumbai 400001 (`navigator.geolocation` failure stub in `tataneu-local/server.mjs`).
- Client-side click navigation requests route payloads (`/categories.data`, `/loyalty.data`) and lazy fonts that the capture does not contain (`HTTP 404`). Click tests therefore assert URL/origin locally and skip landing proof; `network.criticalFailures` is only asserted against non-local targets.
