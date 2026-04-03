export const sellerRevenueRanges = [
  { id: 'under-2500', label: 'Under $2,500 / month', selected: true },
  { id: '2500-10000', label: '$2,500 - $10,000 / month', selected: false },
  { id: '10000-50000', label: '$10,000 - $50,000 / month', selected: false },
  { id: '50000-250000', label: '$50,000 - $250,000 / month', selected: false },
  { id: '250000-1000000', label: '$250,000 - $1,000,000 / month', selected: false },
  { id: '1000000-10000000', label: '$1,000,000 - $10,000,000 / month', selected: false },
  { id: '10000000-plus', label: '$10,000,000+ / month', selected: false },
] as const;
