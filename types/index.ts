export type LocatorCandidate = {
  name: string;
  locator: import('@playwright/test').Locator;
};

export type LocatorResolution = {
  used: string;
  locator: import('@playwright/test').Locator;
  fallbackUsed: boolean;
};
