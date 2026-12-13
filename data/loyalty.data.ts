export const LOYALTY_SIDE_NAV = [
  { name: 'Home', path: '/' },
  { name: 'More', path: '/categories' },
  { name: 'Tata Neu Rewards', path: '/loyalty' },
  { name: 'NeuCard', path: '/v2/finance/creditcard/product-detail' },
  { name: 'Offers', path: '/offers/zone' },
] as const;

export const loyaltyData = {
  path: '/loyalty',
  currentNavItem: 'Tata Neu Rewards',
  loginRedirectFragment: 'redirectUrl=%2Floyalty',
  copyright: '\u00a9 Copyright 2026. All Rights Reserved',
} as const;
