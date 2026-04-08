import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OnboardingHeader } from '../../components/onboarding/OnboardingHeader';
import { OnboardingPrimaryButton } from '../../components/onboarding/OnboardingPrimaryButton';
import { OnboardingSelectField } from '../../components/onboarding/OnboardingSelectField';
import { OnboardingTextField } from '../../components/onboarding/OnboardingTextField';
import { VerifyAddressSheet } from '../../components/onboarding/VerifyAddressSheet';
import { sellerReturnAddressFields } from '../../constants/sellerReturnAddressFields';
import { useSellerOnboarding } from '../../context/SellerOnboardingContext';
import type { OnboardingScreenProps } from '../../types/onboarding';

type AddressFormState = {
  businessName: string;
  streetAddress: string;
  aptSuite: string;
  zipCode: string;
};

type AddressFormField =
  | 'businessName'
  | 'streetAddress'
  | 'city'
  | 'state'
  | 'zipCode';

type AddressFormErrors = Partial<Record<AddressFormField, string>>;

const ZIP_CODE_REGEX = /^\d{5}$/;

export function SellerReturnAddressScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
  const {
    sellerOnboardingState,
    setSellerOnboardingState,
    isSubmitting,
    submitError,
    clearSubmitError,
  } = useSellerOnboarding();
  const [isVerifySheetOpen, setIsVerifySheetOpen] = useState(false);
  const [errors, setErrors] = useState<AddressFormErrors>({});
  const formValues = sellerOnboardingState.returnAddress;
  const selectedCity = formValues.city;
  const selectedState = formValues.state;

  const cityOptions = [
    { label: 'Los Angeles', value: 'los-angeles' },
    { label: 'Miami', value: 'miami' },
    { label: 'New York City', value: 'new-york-city' },
    { label: 'San Francisco', value: 'san-francisco' },
    { label: 'Seattle', value: 'seattle' },
  ];

  const stateOptions = [
    { label: 'California', value: 'california' },
    { label: 'Florida', value: 'florida' },
    { label: 'Illinois', value: 'illinois' },
    { label: 'New York', value: 'new-york' },
    { label: 'Texas', value: 'texas' },
  ];

  const selectedCityLabel =
    cityOptions.find((option) => option.value === selectedCity)?.label ?? 'City';
  const selectedStateLabel =
    stateOptions.find((option) => option.value === selectedState)?.label ?? 'State';
  const trimmedStreetAddress = formValues.streetAddress.trim() || 'Street address';
  const trimmedAptSuite = formValues.aptSuite.trim();
  const trimmedZipCode = formValues.zipCode.trim() || 'Zip Code';
  const addressLineTwo = `${selectedCityLabel}, ${selectedStateLabel} ${trimmedZipCode}`;
  const yourAddressLines: [string, string] = [
    trimmedAptSuite ? `${trimmedStreetAddress}, ${trimmedAptSuite}` : trimmedStreetAddress,
    addressLineTwo,
  ];
  const suggestedAddressLines: [string, string] = [
    trimmedAptSuite ? `${trimmedStreetAddress} ${trimmedAptSuite}` : trimmedStreetAddress,
    addressLineTwo,
  ];

  const updateTextValue = (key: keyof AddressFormState, value: string) => {
    setSellerOnboardingState((currentValue) => ({
      ...currentValue,
      returnAddress: {
        ...currentValue.returnAddress,
        [key]: value,
      },
    }));
    clearSubmitError();

    if (key === 'businessName' || key === 'streetAddress' || key === 'zipCode') {
      setErrors((currentErrors) => {
        if (!currentErrors[key]) {
          return currentErrors;
        }

        return {
          ...currentErrors,
          [key]: undefined,
        };
      });
    }
  };

  const validateField = (field: AddressFormField): string | undefined => {
    switch (field) {
      case 'businessName':
        return formValues.businessName.trim()
          ? undefined
          : 'Business name is required.';
      case 'streetAddress':
        return formValues.streetAddress.trim()
          ? undefined
          : 'Street address is required.';
      case 'city':
        return selectedCity ? undefined : 'City is required.';
      case 'state':
        return selectedState ? undefined : 'State is required.';
      case 'zipCode': {
        const normalizedZipCode = formValues.zipCode.trim();

        if (!normalizedZipCode) {
          return 'ZIP Code is required.';
        }

        return ZIP_CODE_REGEX.test(normalizedZipCode)
          ? undefined
          : 'Enter a valid 5-digit ZIP Code.';
      }
      default:
        return undefined;
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: AddressFormErrors = {
      businessName: validateField('businessName'),
      streetAddress: validateField('streetAddress'),
      city: validateField('city'),
      state: validateField('state'),
      zipCode: validateField('zipCode'),
    };

    setErrors(nextErrors);

    return !Object.values(nextErrors).some(Boolean);
  };

  const clearFieldError = (field: AddressFormField) => {
    setErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors;
      }

      return {
        ...currentErrors,
        [field]: undefined,
      };
    });
  };

  const handleOpenVerifySheet = () => {
    if (!validateForm()) {
      return;
    }

    setIsVerifySheetOpen(true);
  };

  const handleCloseVerifySheet = () => {
    setIsVerifySheetOpen(false);
  };

  const handleKeepMyAddress = () => {
    setIsVerifySheetOpen(false);
    onContinue();
  };

  const handleUseSuggestedAddress = () => {
    setIsVerifySheetOpen(false);
    onContinue();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="auto" />
      <View style={styles.screen}>
        <OnboardingHeader
          canGoBack={canGoBack}
          onBack={onBack}
          progress={progress}
          progressLabel={progressLabel}
        />
        <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
          <Text style={styles.heading}>What is your return address?</Text>
          <Text style={styles.subheading}>
            This location helps determine shipping rates, local pickup availability, and fast local delivery options for your buyers.
          </Text>

          <View style={styles.form}>
            {sellerReturnAddressFields.map((field) => (
              field.type === 'select' ? (
                <OnboardingSelectField
                  key={field.id}
                  label={field.label}
                  options={field.id === 'city' ? cityOptions : stateOptions}
                  placeholder={`Select ${field.label.toLowerCase()}`}
                  value={field.id === 'city' ? selectedCity : selectedState}
                  errorMessage={field.id === 'city' ? errors.city : errors.state}
                  onValueChange={
                    field.id === 'city'
                      ? (value) => {
                        setSellerOnboardingState((current) => ({
                          ...current,
                          returnAddress: {
                            ...current.returnAddress,
                            city: value,
                          },
                        }));
                        clearFieldError('city');
                        clearSubmitError();
                      }
                      : (value) => {
                        setSellerOnboardingState((current) => ({
                          ...current,
                          returnAddress: {
                            ...current.returnAddress,
                            state: value,
                          },
                        }));
                        clearFieldError('state');
                        clearSubmitError();
                      }
                  }
                />
              ) : (
                <OnboardingTextField
                  key={field.id}
                  label={field.label}
                    errorMessage={
                      field.id === 'business-name'
                        ? errors.businessName
                        : field.id === 'street-address'
                          ? errors.streetAddress
                          : field.id === 'zip-code'
                            ? errors.zipCode
                            : undefined
                    }
                  inputProps={{
                    editable: true,
                    autoCapitalize:
                      field.id === 'zip-code' ? 'none' : 'words',
                    keyboardType: field.id === 'zip-code' ? 'number-pad' : 'default',
                    value:
                      field.id === 'business-name'
                        ? formValues.businessName
                        : field.id === 'street-address'
                          ? formValues.streetAddress
                          : field.id === 'apt-suite'
                            ? formValues.aptSuite
                            : formValues.zipCode,
                    onChangeText: (value) => {
                      if (field.id === 'business-name') {
                        updateTextValue('businessName', value);
                        return;
                      }

                      if (field.id === 'street-address') {
                        updateTextValue('streetAddress', value);
                        return;
                      }

                      if (field.id === 'apt-suite') {
                        updateTextValue('aptSuite', value);
                        return;
                      }

                      updateTextValue('zipCode', value);
                    },
                    onBlur: () => {
                      if (field.id === 'business-name') {
                        setErrors((currentErrors) => ({
                          ...currentErrors,
                          businessName: validateField('businessName'),
                        }));
                        return;
                      }

                      if (field.id === 'street-address') {
                        setErrors((currentErrors) => ({
                          ...currentErrors,
                          streetAddress: validateField('streetAddress'),
                        }));
                        return;
                      }

                      if (field.id === 'zip-code') {
                        setErrors((currentErrors) => ({
                          ...currentErrors,
                          zipCode: validateField('zipCode'),
                        }));
                      }
                    },
                  }}
                />
              )
            ))}
          </View>
        </ScrollView>
        <View style={styles.footer}>
          {submitError ? (
            <Text style={styles.submitErrorText}>{submitError}</Text>
          ) : null}
          <OnboardingPrimaryButton
            label={isSubmitting ? 'Submitting...' : 'Continue'}
            onPress={handleOpenVerifySheet}
            disabled={isSubmitting}
          />
        </View>
      </View>
      <VerifyAddressSheet
        visible={isVerifySheetOpen}
        yourAddressLines={yourAddressLines}
        suggestedAddressLines={suggestedAddressLines}
        onClose={handleCloseVerifySheet}
        onKeepAddress={handleKeepMyAddress}
        onUseSuggestedAddress={handleUseSuggestedAddress}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  contentContainer: { paddingHorizontal: 18, paddingTop: 28, paddingBottom: 24 },
  heading: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 44,
    lineHeight: 48,
    letterSpacing: 0,
    color: '#101010',
  },
  subheading: {
    marginTop: 7,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#888',
  },
  form: { marginTop: 28, gap: 16 },
  footer: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16, backgroundColor: '#FFFFFF' },
  submitErrorText: {
    marginBottom: 8,
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#E8453C',
  },
});
