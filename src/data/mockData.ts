export const keyMetrics: {
  id: string;
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  description: string;
}[] = [
  {
    id: 'sp500',
    title: 'S&P 500 Index',
    value: '5,982.45',
    change: '+1.2%',
    trend: 'up',
    description: 'Market close performance',
  },
  {
    id: 'tariffs',
    title: 'Active Tariffs',
    value: '$380B',
    change: '+15%',
    trend: 'up',
    description: 'Estimated annual revenue impact',
  },
  {
    id: 'debt',
    title: 'National Debt',
    value: '$34.5T',
    change: '+0.8%',
    trend: 'up',
    description: 'Total public debt outstanding',
  },
  {
    id: 'unemployment',
    title: 'Unemployment Rate',
    value: '3.8%',
    change: '-0.1%',
    trend: 'down',
    description: 'Current national average',
  }
];

export const tariffData = [
  { country: 'China', rate: 60, sector: 'Technology', impact: 250 },
  { country: 'Mexico', rate: 25, sector: 'Automotive', impact: 85 },
  { country: 'Canada', rate: 25, sector: 'Agriculture', impact: 45 },
  { country: 'EU', rate: 10, sector: 'Manufacturing', impact: 60 },
  { country: 'Other', rate: 10, sector: 'Various', impact: 30 },
];

export const marketData = [
  { month: 'Jan', sp500: 4800, dow: 37500, nasdaq: 15000 },
  { month: 'Feb', sp500: 4950, dow: 38200, nasdaq: 15500 },
  { month: 'Mar', sp500: 5100, dow: 39000, nasdaq: 16000 },
  { month: 'Apr', sp500: 5050, dow: 38500, nasdaq: 15800 },
  { month: 'May', sp500: 5200, dow: 39500, nasdaq: 16500 },
  { month: 'Jun', sp500: 5400, dow: 40000, nasdaq: 17200 },
  { month: 'Jul', sp500: 5500, dow: 40500, nasdaq: 17800 },
  { month: 'Aug', sp500: 5450, dow: 40200, nasdaq: 17500 },
  { month: 'Sep', sp500: 5600, dow: 41000, nasdaq: 18000 },
  { month: 'Oct', sp500: 5750, dow: 41800, nasdaq: 18500 },
  { month: 'Nov', sp500: 5900, dow: 42500, nasdaq: 19000 },
  { month: 'Dec', sp500: 5982, dow: 43000, nasdaq: 19200 },
];

export const cabinetMembers = [
  { role: 'Secretary of State', name: 'Marco Rubio', status: 'Confirmed', date: 'Jan 2025' },
  { role: 'Secretary of Treasury', name: 'Scott Bessent', status: 'Confirmed', date: 'Jan 2025' },
  { role: 'Secretary of Defense', name: 'Pete Hegseth', status: 'Confirmed', date: 'Jan 2025' },
  { role: 'Attorney General', name: 'Pam Bondi', status: 'Confirmed', date: 'Jan 2025' },
  { role: 'DOGE Co-Lead', name: 'Elon Musk', status: 'Appointed', date: 'Nov 2024' },
  { role: 'DOGE Co-Lead', name: 'Vivek Ramaswamy', status: 'Appointed', date: 'Nov 2024' },
];

export const recentActions = [
  { id: 1, date: '2025-01-20', title: 'Executive Order 1', description: 'Border security and immigration enforcement directive.', category: 'Immigration' },
  { id: 2, date: '2025-01-22', title: 'Trade Directive', description: 'Implementation of 25% tariff on imports from Mexico and Canada.', category: 'Trade' },
  { id: 3, date: '2025-01-25', title: 'Energy Policy', description: 'Authorization for new drilling permits on federal lands.', category: 'Energy' },
  { id: 4, date: '2025-02-01', title: 'DOGE Initiative', description: 'First round of federal agency budget reduction proposals submitted.', category: 'Government' },
];

export const familyHoldings = [
  { asset: 'Trump Media & Technology Group (DJT)', owner: 'Donald Trump', value: '$3.5B', change: '+5.2%', type: 'Equity' },
  { asset: 'Real Estate Portfolio (NY, FL, IL)', owner: 'Trump Organization', value: '$1.8B', change: '+1.1%', type: 'Real Estate' },
  { asset: 'Golf Courses & Resorts', owner: 'Trump Organization', value: '$850M', change: '+2.4%', type: 'Real Estate' },
  { asset: 'Cryptocurrency Holdings', owner: 'Donald Trump', value: '$5M', change: '-1.5%', type: 'Crypto' },
  { asset: 'Affinity Partners Fund', owner: 'Jared Kushner', value: '$3.0B AUM', change: 'N/A', type: 'Private Equity' },
];

export const wealthDistribution = [
  { name: 'Truth Social (DJT)', value: 3500 },
  { name: 'Real Estate (NYC/SF)', value: 1100 },
  { name: 'Golf Clubs & Resorts', value: 850 },
  { name: 'Cash & Liquid Assets', value: 410 },
  { name: 'Other Assets', value: 100 },
];

export const cryptoHoldings = [
  { asset: 'Ethereum (ETH)', amount: '1,500 ETH', value: '$4.5M', change: '+2.4%', wallet: 'Public Wallet 1' },
  { asset: 'Maga Coin (TRUMP)', amount: '579,290 TRUMP', value: '$3.2M', change: '+15.2%', wallet: 'Public Wallet 1' },
  { asset: 'Wrapped Ethereum (WETH)', amount: '450 WETH', value: '$1.3M', change: '+2.1%', wallet: 'Public Wallet 1' },
  { asset: 'NFT Royalties', amount: 'Various', value: '$2.1M', change: '-5.4%', wallet: 'Multiple' },
  { asset: 'World Liberty Financial', amount: 'Token Allocation', value: 'Undisclosed', change: 'N/A', wallet: 'Project Wallet' }
];
