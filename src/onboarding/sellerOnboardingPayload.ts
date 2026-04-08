import type { SellerOnboardingState } from '../types/onboarding';

export type SellerOnboardingPayload = {
  acceptedStandards: boolean;
  categoryId?: string;
  subcategoryIds: string[];
  sellingChannels: {
    ids: string[];
    websiteUrl?: string;
  };
  promotionChannels: Array<{
    id: string;
    value?: string;
  }>;
  marketplaces: {
    selectedOptionIds: string[];
    customOptions: Record<string, string[]>;
  };
  revenueId?: string;
  teamSizeId?: string;
  liveStreamHoursId?: string;
  returnAddress: {
    businessName: string;
    streetAddress: string;
    aptSuite?: string;
    city: string;
    state: string;
    zipCode: string;
  };
};

export function buildSellerOnboardingPayload(
  state: SellerOnboardingState
): SellerOnboardingPayload {
  return {
    acceptedStandards: state.hasAcceptedStandards,
    categoryId: state.selectedCategoryId,
    subcategoryIds: state.selectedSubcategoryIds,
    sellingChannels: {
      ids: state.selectedChannelIds,
      websiteUrl: state.websiteUrl.trim() || undefined,
    },
    promotionChannels: state.selectedPromotionChannelIds.map((id) => ({
      id,
      value: state.promotionChannelInputs[id]?.trim() || undefined,
    })),
    marketplaces: {
      selectedOptionIds: state.selectedMarketplaceOptionIds,
      customOptions: Object.fromEntries(
        Object.entries(state.customMarketplaceOptions).map(([groupId, options]) => [
          groupId,
          options.map((option) => option.label),
        ])
      ),
    },
    revenueId: state.selectedRevenueId,
    teamSizeId: state.selectedTeamSizeId,
    liveStreamHoursId: state.selectedLiveStreamHoursId,
    returnAddress: {
      businessName: state.returnAddress.businessName.trim(),
      streetAddress: state.returnAddress.streetAddress.trim(),
      aptSuite: state.returnAddress.aptSuite.trim() || undefined,
      city: state.returnAddress.city ?? '',
      state: state.returnAddress.state ?? '',
      zipCode: state.returnAddress.zipCode.trim(),
    },
  };
}
