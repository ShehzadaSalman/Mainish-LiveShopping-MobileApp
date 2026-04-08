type MarketplaceOption = {
  id: string;
  label: string;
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
      { id: 'amazon', label: 'Amazon' },
      { id: 'ebay', label: 'E-bay' },
      { id: 'etsy', label: 'Etsy' },
      { id: 'walmart', label: 'Walmart Marketplaces' },
      { id: 'other-marketplaces', label: 'Other', outlinedTeal: true },
    ],
    showInput: true,
    inputPlaceholder: 'Enter marketplace name',
  },
  {
    id: 'social-commerce',
    title: 'Social Commerce',
    options: [
      { id: 'facebook-shop', label: 'Facebook Shop' },
      { id: 'instagram-shop', label: 'Instagram Shop' },
      { id: 'tiktok-shop', label: 'TikTok Shop' },
      { id: 'palmstreet', label: 'PalmStreet' },
      { id: 'whatnot', label: 'WhatNot' },
    ],
  },
  {
    id: 'website-store',
    title: 'Your own website / online store',
    options: [
      { id: 'shopify', label: 'Shopify' },
      { id: 'woocommerce', label: 'WooCommerce' },
      { id: 'wix', label: 'Wix / Squarespace' },
      { id: 'bigcommerce', label: 'BigCommerce' },
      { id: 'other-store', label: 'Other' },
    ],
  },
  {
    id: 'local-selling',
    title: 'Local Selling',
    options: [
      { id: 'physical-retail-store', label: 'Physical retail store' },
      {
        id: 'restaurant',
        label: 'Restaurant / cafe / food business',
      },
    ],
  },
] as const;
