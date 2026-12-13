export const CATEGORY_SIDE_NAV = [
  { name: 'Home', path: '/' },
  { name: 'More', path: '/categories' },
  { name: 'Tata Neu Rewards', path: '/loyalty' },
  { name: 'NeuCard', path: '/v2/finance/creditcard/product-detail' },
  { name: 'Offers', path: '/offers/zone' },
] as const;

interface CategoryCard {
  readonly name: string;
  readonly path: string;
  readonly query?: string;
}

interface CategorySection {
  readonly heading: string;
  readonly cards: readonly CategoryCard[];
}

export const CATEGORY_SECTIONS: readonly CategorySection[] = [
  {
    heading: 'Top picks',
    cards: [
      { name: 'Credit Cards', path: '/creditcard' },
      { name: 'Personal Loan', path: '/v2/personal-loan' },
      { name: 'Investment Plans', path: '/swt' },
      { name: 'Hotels', path: '/travel/home' },
    ],
  },
  {
    heading: 'Daily',
    cards: [
      { name: 'Grocery', path: '/swt' },
      { name: 'Pharmacy', path: '/swt' },
    ],
  },
  {
    heading: 'Electronics',
    cards: [
      { name: 'Mobiles', path: '/native-electronics/slp/mobiles' },
      { name: 'Gadgets', path: '/native-electronics/slp/electronicgadget' },
      { name: 'TV & Appliances', path: '/native-electronics/slp/appliances' },
      { name: 'Laptops', path: '/native-electronics/slp/laptopslp' },
      { name: 'Appliance Care', path: '/electronics/listing/amc/c/6834' },
    ],
  },
  {
    heading: 'Travel',
    cards: [
      { name: 'Luxe Escapes', path: '/travel/hotels/srp' },
      { name: 'Smart Stays', path: '/travel/hotels/srp' },
      { name: 'Vacation Homes', path: '/travel/hotels/srp' },
      { name: 'Global Getaways', path: '/travel/hotels/srp' },
      { name: 'Flights', path: '/travel/home' },
      { name: 'Forex card', path: '/forex-card/home' },
    ],
  },
  {
    heading: 'Fashion & Lifestyle',
    cards: [
      { name: 'Fashion', path: '/categories/gating-new' },
      { name: 'Footwear', path: '/swt' },
      { name: 'Luxury', path: '/swt' },
      { name: 'Jewellery', path: '/swt' },
    ],
  },
  {
    heading: 'Cards & Loans',
    cards: [
      { name: 'HDFC Bank Credit Card', path: '/v2/finance/creditcard/product-detail' },
      { name: 'SBI Credit Card', path: '/v2/finance/creditcard/sbi/product-detail' },
      { name: 'Loan on card', path: '/loan-against-assets/insta-jumbo-loan/insta-jumbo-form.html' },
      { name: 'Free Credit Score', path: '/finance/credit-report/redirect-landing' },
      { name: 'Gold Loan', path: '/finance/gold-loan' },
    ],
  },
  {
    heading: 'Investments and Insurance',
    cards: [
      { name: 'Fixed Deposit', path: '/fixed-deposit/home-redirection' },
      { name: 'Bonds', path: '/bonds' },
      { name: 'Term life insurance', path: '/swt' },
    ],
  },
  {
    heading: 'Payments',
    cards: [
      { name: 'Bill Payments', path: '/bill-pay/download-app' },
      { name: 'UPI & Cards', path: '/tataPayPWA/pwawebpage' },
    ],
  },
  {
    heading: 'Do More with Neu',
    cards: [
      { name: 'Lab Tests', path: '/swt' },
      { name: 'Tata Play', path: '/categories/slp/entertainment' },
      { name: 'Fitness', path: '/swt' },
      { name: 'Gold Coins', path: '/swt' },
      { name: 'Beauty', path: '/swt' },
      { name: 'Eyewear', path: '/swt' },
      { name: 'Watches', path: '/swt' },
    ],
  },
] as const;

