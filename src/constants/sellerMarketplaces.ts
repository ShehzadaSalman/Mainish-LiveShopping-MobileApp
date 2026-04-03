type MarketplaceOption = {
  id: string;
  label: string;
  selected: boolean;
  outlinedTeal?: boolean;
};

type MarketplaceGroup = {
  id: string;
  title: string;
  options: MarketplaceOption[];
  showInput?: boolean;
  inputPlaceholder?: string;
};

export const marketplaceGroups: MarketplaceGroup[] = [
  {
    id: 'major-marketplaces',
    title: 'Major Marketplaces',
    options: [
      { id: 'amazon', label: 'Amazon', selected: true },
      { id: 'ebay', label: 'E-bay', selected: false },
      { id: 'etsy', label: 'Etsy', selected: false },
      { id: 'walmart', label: 'Walmart Marketplaces', selected: false },
      { id: 'other-marketplaces', label: 'Other', selected: false, outlinedTeal: true },
    ],
    showInput: true,
    inputPlaceholder: 'Enter marketplace name',
  },
  {
    id: 'social-commerce',
    title: 'Social Commerce',
    options: [
      { id: 'facebook-shop', label: 'Facebook Shop', selected: true },
      { id: 'instagram-shop', label: 'Instagram Shop', selected: false },
      { id: 'tiktok-shop', label: 'TikTok Shop', selected: false },
      { id: 'palmstreet', label: 'PalmStreet', selected: false },
      { id: 'whatnot', label: 'WhatNot', selected: false },
    ],
  },
  {
    id: 'website-store',
    title: 'Your own website / online store',
    options: [
      { id: 'shopify', label: 'Shopify', selected: true },
      { id: 'woocommerce', label: 'WooCommerce', selected: false },
      { id: 'wix', label: 'Wix / Squarespace', selected: false },
      { id: 'bigcommerce', label: 'BigCommerce', selected: false },
      { id: 'other-store', label: 'Other', selected: false },
    ],
  },
  {
    id: 'local-selling',
    title: 'Local Selling',
    options: [
      { id: 'physical-retail-store', label: 'Physical retail store', selected: true },
      {
        id: 'restaurant',
        label: 'Restaurant / cafe / food business',
        selected: false,
      },
    ],
  },
] as const;
