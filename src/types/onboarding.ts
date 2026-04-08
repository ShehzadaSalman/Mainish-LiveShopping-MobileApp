export type MarketplaceCustomOption = {
  id: string;
  label: string;
};

export type SellerReturnAddressState = {
  businessName: string;
  streetAddress: string;
  aptSuite: string;
  city?: string;
  state?: string;
  zipCode: string;
};

export type SellerOnboardingState = {
  hasAcceptedStandards: boolean;
  selectedCategoryId?: string;
  selectedSubcategoryIds: string[];
  selectedChannelIds: string[];
  websiteUrl: string;
  selectedPromotionChannelIds: string[];
  promotionChannelInputs: Record<string, string>;
  selectedMarketplaceOptionIds: string[];
  marketplaceGroupInputValues: Record<string, string>;
  customMarketplaceOptions: Record<string, MarketplaceCustomOption[]>;
  selectedRevenueId?: string;
  selectedTeamSizeId?: string;
  selectedLiveStreamHoursId?: string;
  returnAddress: SellerReturnAddressState;
};

export type OnboardingScreenProps = {
  canGoBack: boolean;
  onBack: () => void;
  onContinue: () => void;
  progress: number;
  progressLabel: string;
};
