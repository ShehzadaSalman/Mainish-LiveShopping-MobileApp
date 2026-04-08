import type { SellerOnboardingState } from '../types/onboarding';

export function createInitialSellerOnboardingState(): SellerOnboardingState {
  return {
    hasAcceptedStandards: false,
    selectedCategoryId: undefined,
    selectedSubcategoryIds: [],
    selectedChannelIds: [],
    websiteUrl: '',
    selectedPromotionChannelIds: [],
    promotionChannelInputs: {},
    selectedMarketplaceOptionIds: [],
    marketplaceGroupInputValues: {},
    customMarketplaceOptions: {},
    selectedRevenueId: undefined,
    selectedTeamSizeId: undefined,
    selectedLiveStreamHoursId: undefined,
    returnAddress: {
      businessName: '',
      streetAddress: '',
      aptSuite: '',
      city: undefined,
      state: undefined,
      zipCode: '',
    },
  };
}
