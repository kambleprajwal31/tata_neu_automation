# Tata Neu Homepage Automation (Playwright + TypeScript)

Desktop guest-user automation suite for the Tata Neu homepage (production-safe). No login/OTP/payment/state-changing actions.

## Stack
- Playwright Test + TypeScript
- Page Object Model (`pages/`, `components/`)
- Custom fixtures + network monitor (`fixtures/`, `utils/`)
- GitHub Actions CI (`.github/workflows/playwright.yml`)

## Scope
- Desktop 1440x900, guest user
- Smoke, navigation, footer/category checks, link hygiene, accessibility (axe + keyboard), network resilience
- Out of scope: mobile/tablet, real login/OTP, payments, visual regression

## Setup
```bash
npm ci
npx playwright install --with-deps
copy .env.example .env   # optional; BASE_URL defaults to production
```

## Run
```bash
npm run typecheck
npm run lint:patterns
npm run test:smoke
npm test
npm run test:a11y
npm run test:cross-browser
npm run report
```

## Evidence (what was actually performed)
- Automated suites: `tests/smoke.spec.ts`, `homepage.spec.ts`, `homepage.accessibility.spec.ts`, `homepage.discovery.spec.ts`, `homepage.links.spec.ts`, `network.spec.ts` (23 tests total).
- Recorded execution (2026-11-30, prod, Chromium headed, 1 worker): initial run 17 passed / 15 failed (31 executions); affected reruns after fixes passed except known app/env issues; smoke final 2 passed / 3 failed; Firefox/WebKit SMK-001 passed once. Full suite not rerun end-to-end.
- Confirmed app defects: nudge close button accessible name "Icon Button"; axe `label-content-name-mismatch` (serious). See `docs/REVIEW-AND-RESULTS.md`.
- Generated runtime inventory: `artifacts/homepage-element-inventory.json|.md` (77 elements, 0 unclassified) when discovery ran.
- Detailed evidence/docs: `docs/QA-STRATEGY.md`, `docs/TEST-CASES.md`, `docs/REVIEW-AND-RESULTS.md`.

## Notes
- Production can throttle automated browsers (`net::ERR_HTTP2_PROTOCOL_ERROR` observed); Chromium runs headed/serial by design.
- `test-results/`, `playwright-report/`, `artifacts/` are gitignored; attach them as CI artifacts/GitHub Release evidence when publishing runs.
