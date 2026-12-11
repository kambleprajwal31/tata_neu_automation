/** Application paths relative to BASE_URL. Evidence: live observation, guest user. */
export const ROUTES = {
  home: '/',
  locationSelection: '/location-view-all',
} as const;

/** Observed document titles. These are SEO/CMS copy: change them only with owner approval. */
export const TITLES = {
  home: 'Online Shopping Site for Mobiles, Electronics, Finance, Lifestyle & More – Tata Neu',
  login: 'Tata Neu Login – Sign in to Your Tata Neu Account',
  locationSelection: 'Select an address | Tata Neu',
} as const;
