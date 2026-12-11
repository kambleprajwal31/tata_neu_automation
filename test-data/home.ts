/** A link the homepage must expose. `path` excludes the query string, which is campaign-driven. */
export interface LinkExpectation {
  readonly name: string;
  readonly path: string;
  /** Query fragment that carries business meaning (for example the travel line of business). */
  readonly query?: string;
}

export interface FooterGroup {
  readonly heading: string;
  readonly links: readonly LinkExpectation[];
}

/** REQ-HOME-005: desktop side navigation. Baseline observed 2026-11-30; every item must exist. */
export const SIDE_NAV_ITEMS: readonly LinkExpectation[] = [
  { name: 'Home', path: '/' },
  { name: 'More', path: '/categories' },
  { name: 'Tata Neu Rewards', path: '/neupass' },
  { name: 'NeuCard', path: '/v2/finance/creditcard/product-detail' },
  { name: 'Offers', path: '/offers/zone' },
];

/** REQ-HOME-007: hero category cards. The personalised card is deliberately not listed. */
export const HERO_CARDS: readonly LinkExpectation[] = [
  { name: 'EXPLORE', path: '/neupass' },
  { name: 'NeuCard', path: '/v2/finance/creditcard/product-detail' },
  { name: 'Electronics', path: '/native-electronics/slp' },
  { name: 'Finance', path: '/finance/home' },
  { name: 'Hotel', path: '/travel/home', query: 'lob=hotel' },
];

/** REQ-HOME-009: footer link groups. Baseline observed 2026-11-30; every link must exist. */
export const FOOTER_GROUPS: readonly FooterGroup[] = [
  {
    heading: 'Categories',
    links: [
      { name: 'Hotels', path: '/travel/home', query: 'lob=hotel' },
      { name: 'Flights', path: '/travel/home', query: 'lob=flight' },
      { name: 'Mobiles', path: '/native-electronics/slp/mobiles' },
      { name: 'Electronics', path: '/native-electronics/slp' },
      { name: 'Televisions & Accessories', path: '/native-electronics/slp/appliances' },
      { name: 'Gadgets', path: '/native-electronics/slp/electronicgadget' },
      { name: 'Sports Essentials', path: '/sportsessentials' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { name: 'Credit Card', path: '/creditcard/' },
      { name: 'Personal Loan', path: '/v2/personal-loan' },
      { name: 'Digital Gold', path: '/gold/buy' },
      { name: 'Forex Card', path: '/cards/forex-card' },
      { name: 'Bonds', path: '/investments/bonds' },
      { name: 'Fixed Deposit', path: '/investments/fixed-deposit' },
      { name: 'Bill Payments', path: '/bill-pay/download-app' },
      { name: 'Credit Score', path: '/finance/credit-report' },
    ],
  },
  {
    heading: 'About Us',
    links: [
      { name: 'Help & Support', path: '/help' },
      { name: 'Offer T&Cs', path: '/alloffers/tnc' },
      { name: 'Legal', path: '/legal' },
    ],
  },
];

export const FOOTER_LEGAL_LINKS: readonly LinkExpectation[] = [
  { name: 'Privacy Policy', path: '/login/privacypolicy' },
  { name: 'Terms & Conditions', path: '/legal' },
];

/** Third-party destinations are asserted by href prefix only and are never opened. */
export interface ExternalLinkExpectation {
  readonly label: string;
  readonly hrefPrefix: string;
  readonly expectedCount: number;
}

export const FOOTER_EXTERNAL_LINKS: readonly ExternalLinkExpectation[] = [
  { label: 'Instagram', hrefPrefix: 'https://www.instagram.com/tataneuofficial', expectedCount: 1 },
  { label: 'Facebook', hrefPrefix: 'https://www.facebook.com/TataNeuOfficial', expectedCount: 1 },
  { label: 'YouTube', hrefPrefix: 'https://www.youtube.com/@tataneuofficial', expectedCount: 1 },
  { label: 'Twitter', hrefPrefix: 'https://twitter.com/tata_neu', expectedCount: 1 },
  { label: 'LinkedIn', hrefPrefix: 'https://in.linkedin.com/showcase/tataneu', expectedCount: 1 },
  { label: 'Marketbrew', hrefPrefix: 'https://www.marketbrew.in/', expectedCount: 1 },
  { label: 'App download', hrefPrefix: 'https://neu.in/', expectedCount: 2 },
];

/** Total links observed in the footer: 7 + 8 + 3 + 2 legal + 8 external. */
export const FOOTER_LINK_TOTAL = 28;
