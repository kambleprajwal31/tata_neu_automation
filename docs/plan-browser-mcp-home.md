# Plan: MCP-driven home-page test creation (resume point)

## State

- Playwright MCP was wired in `%USERPROFILE%\.config\opencode\opencode.json` but defaulted to the `chrome` channel; `chrome.exe` is absent and `npx playwright install chrome` fails (privileges).
- Decision: run the MCP on installed Edge via `--browser=msedge` + persistent `--user-data-dir` (warm cookies/cache). Verified: `chromium.launch({channel:'msedge'})` → OK (158.0.4370.61).
- Local server: `tataneu-local/server.mjs` on port 3000, returns 200.
- Geolocation stub: added to server.mjs (head script makes `getCurrentPosition` fail fast, app falls back to hardcoded default location Borabazar / pin 400001). No prompt, no reverse-geocode call.

## Next steps (new session, after opencode restart)

1. Verify MCP: `browser_navigate http://localhost:3000/` → `browser_snapshot`, `browser_console_messages`, `browser_network_requests`. Expect no location prompt and default location label.
2. Explore `/` (skill: playwright-cli `plan → generate → heal`): header, side-nav aria-current, hero h1/cards, carousel prev/next + aria-live, nudge dismiss + persistence, location picker open/close, footer/copyright. Record observed outcomes only.
3. Update `docs/homepage-analysis.md` (addendum) and `docs/homepage-test-cases.md` (new IDs, e.g. HOME-LOC-001, HOME-CAR-003, HOME-NUD-002).
4. Extend `tests/homepage.spec.ts` only (reuse `homePage`, `locators/home.locators.ts`, `resolveLocator`, `hrefPattern`, tags). No new suite, no invented selectors.
5. Verify: `npm run -s typecheck`; `$env:BASE_URL='http://localhost:3000/'; npx playwright test tests/homepage.spec.ts --project=chromium-desktop --reporter=line`.

## Constraints

- No auth/logout/registration tests; Login = visible/enabled/click/navigation response only.
- Uncatured routes (`/explore`, `/login`, location submit) → assert open/close + href only.
- Never report unexecuted tests as passed.

## Fallbacks

- If `--browser=msedge` fails in the MCP, add `--executable-path "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"` and restart.
- If the injected stub breaks rendering, revert the snippet in server.mjs `send()`.
