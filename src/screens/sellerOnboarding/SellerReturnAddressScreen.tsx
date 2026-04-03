import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { OnboardingHeader } from '../../components/onboarding/OnboardingHeader';
import { OnboardingPrimaryButton } from '../../components/onboarding/OnboardingPrimaryButton';
import { OnboardingSelectField } from '../../components/onboarding/OnboardingSelectField';
import { OnboardingTextField } from '../../components/onboarding/OnboardingTextField';
import { VerifyAddressSheet } from '../../components/onboarding/VerifyAddressSheet';
import { sellerReturnAddressFields } from '../../constants/sellerReturnAddressFields';
import type { OnboardingScreenProps } from '../../types/onboarding';

type AddressFormState = {
  businessName: string;
  streetAddress: string;
  aptSuite: string;
  city?: string;
  state?: string;
  zipCode: string;
};

export function SellerReturnAddressScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
  const [isVerifySheetOpen, setIsVerifySheetOpen] = useState(false);
  const [formValues, setFormValues] = useState<AddressFormState>({
    businessName: '',
    streetAddress: '',
    aptSuite: '',
    city: undefined,
    state: undefined,
    zipCode: '',
  });
  const [selectedCity, setSelectedCity] = useState<string>();
  const [selectedState, setSelectedState] = useState<string>();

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

  const updateTextValue = (
    key: keyof Pick<
      AddressFormState,
      'businessName' | 'streetAddress' | 'aptSuite' | 'zipCode'
    >,
    value: string
  ) => {
    setFormValues((currentValue) => ({
      ...currentValue,
      [key]: value,
    }));
  };

  const handleOpenVerifySheet = () => {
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
                  onValueChange={
                    field.id === 'city' ? setSelectedCity : setSelectedState
                  }
                />
              ) : (
                <OnboardingTextField
                  key={field.id}
                  label={field.label}
                  inputProps={{
                    editable: true,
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
                  }}
                />
              )
            ))}
          </View>
        </ScrollView>
        <View style={styles.footer}>
          <OnboardingPrimaryButton
            label="Continue"
            onPress={handleOpenVerifySheet}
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
    maxWidth: 300,
    fontFamily: 'WorkSans_500Bold',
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
});
