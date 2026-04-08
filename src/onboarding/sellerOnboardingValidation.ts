import type { SellerOnboardingState } from '../types/onboarding';

export type SellerOnboardingValidationIssue = {
  path: string;
  message: string;
};

export type SellerOnboardingValidationResult = {
  isValid: boolean;
  issues: SellerOnboardingValidationIssue[];
};

const ZIP_CODE_REGEX = /^\d{5}$/;

export function validateSellerOnboarding(
  state: SellerOnboardingState
): SellerOnboardingValidationResult {
  const issues: SellerOnboardingValidationIssue[] = [];

  if (!state.hasAcceptedStandards) {
    issues.push({
      path: 'hasAcceptedStandards',
      message: 'Seller standards must be accepted.',
    });
  }

  if (!state.selectedCategoryId) {
    issues.push({
      path: 'selectedCategoryId',
      message: 'A seller category is required.',
    });
  }

  if (state.selectedSubcategoryIds.length === 0) {
    issues.push({
      path: 'selectedSubcategoryIds',
      message: 'At least one subcategory is required.',
    });
  }

  if (state.selectedChannelIds.length === 0) {
    issues.push({
      path: 'selectedChannelIds',
      message: 'At least one selling channel is required.',
    });
  }

  if (
    state.selectedChannelIds.includes('website') &&
    state.websiteUrl.trim().length === 0
  ) {
    issues.push({
      path: 'websiteUrl',
      message: 'Website URL is required when Website is selected.',
    });
  }

  if (state.selectedPromotionChannelIds.length === 0) {
    issues.push({
      path: 'selectedPromotionChannelIds',
      message: 'At least one promotion channel is required.',
    });
  }

  if (state.selectedMarketplaceOptionIds.length === 0) {
    issues.push({
      path: 'selectedMarketplaceOptionIds',
      message: 'At least one marketplace selection is required.',
    });
  }

  if (!state.selectedRevenueId) {
    issues.push({
      path: 'selectedRevenueId',
      message: 'A revenue range is required.',
    });
  }

  if (!state.selectedTeamSizeId) {
    issues.push({
      path: 'selectedTeamSizeId',
      message: 'A team size is required.',
    });
  }

  if (!state.selectedLiveStreamHoursId) {
    issues.push({
      path: 'selectedLiveStreamHoursId',
      message: 'A live stream hours selection is required.',
    });
  }

  if (!state.returnAddress.businessName.trim()) {
    issues.push({
      path: 'returnAddress.businessName',
      message: 'Business name is required.',
    });
  }

  if (!state.returnAddress.streetAddress.trim()) {
    issues.push({
      path: 'returnAddress.streetAddress',
      message: 'Street address is required.',
    });
  }

  if (!state.returnAddress.city) {
    issues.push({
      path: 'returnAddress.city',
      message: 'City is required.',
    });
  }

  if (!state.returnAddress.state) {
    issues.push({
      path: 'returnAddress.state',
      message: 'State is required.',
    });
  }

  if (!state.returnAddress.zipCode.trim()) {
    issues.push({
      path: 'returnAddress.zipCode',
      message: 'ZIP Code is required.',
    });
  } else if (!ZIP_CODE_REGEX.test(state.returnAddress.zipCode.trim())) {
    issues.push({
      path: 'returnAddress.zipCode',
      message: 'ZIP Code must be 5 digits.',
    });
  }

  return {
    isValid: issues.length === 0,
    issues,
  };
}
