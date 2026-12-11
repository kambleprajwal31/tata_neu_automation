import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';
import { DESKTOP_VIEWPORT, resolveBaseUrl } from './constants/env';

const isCI = Boolean(process.env.CI);
const uaSuffix = process.env.QA_USER_AGENT_SUFFIX?.trim();

type Descriptor = (typeof devices)[string];

function desktop(descriptor: Descriptor): Descriptor {
  return {
    ...descriptor,
    viewport: DESKTOP_VIEWPORT,
    userAgent: uaSuffix ? `${descriptor.userAgent} ${uaSuffix}` : descriptor.userAgent,
  };
}

export default defineConfig({
  testDir: './tests',
  outputDir: 'test-results',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  // Production throttles automated traffic (see README "Known limitations"): serial by default.
  fullyParallel: false,
  forbidOnly: isCI,
  // Retries are a diagnostic aid only: a test that passes on retry is reported as flaky and fails the run in CI.
  retries: isCI ? 2 : 0,
  failOnFlakyTests: isCI,
  workers: Number(process.env.WORKERS ?? 1),
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  use: {
    baseURL: resolveBaseUrl(),
    locale: 'en-IN',
    timezoneId: 'Asia/Kolkata',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium-desktop',
      // Observed 2026-11-30: production rejects headless Chromium at the HTTP/2 layer
      // (net::ERR_HTTP2_PROTOCOL_ERROR) while headed Chromium, headless Firefox and headless WebKit load.
      // Chromium therefore runs headed (CI: under xvfb). No stealth flags are used; ask the site owner
      // to allowlist QA traffic instead.
      use: { ...desktop(devices['Desktop Chrome']), headless: false },
    },
    {
      name: 'firefox-desktop',
      use: { ...desktop(devices['Desktop Firefox']) },
      grep: /@cross-browser/,
    },
    {
      name: 'webkit-desktop',
      use: { ...desktop(devices['Desktop Safari']) },
      grep: /@cross-browser/,
    },
  ],
});
