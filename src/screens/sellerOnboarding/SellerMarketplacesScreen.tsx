import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OnboardingHeader } from '../../components/onboarding/OnboardingHeader';
import { OnboardingPrimaryButton } from '../../components/onboarding/OnboardingPrimaryButton';
import { SelectablePill } from '../../components/onboarding/SelectablePill';
import { marketplaceGroups } from '../../constants/sellerMarketplaces';
import { useSellerOnboarding } from '../../context/SellerOnboardingContext';
import type { OnboardingScreenProps } from '../../types/onboarding';

export function SellerMarketplacesScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
  const { sellerOnboardingState, setSellerOnboardingState } = useSellerOnboarding();
  const {
    selectedMarketplaceOptionIds: selectedOptionIds,
    marketplaceGroupInputValues: groupInputValues,
    customMarketplaceOptions: customGroupOptions,
  } = sellerOnboardingState;

  const toggleOption = (optionId: string) => {
    setSellerOnboardingState((current) => ({
      ...current,
      selectedMarketplaceOptionIds: current.selectedMarketplaceOptionIds.includes(optionId)
        ? current.selectedMarketplaceOptionIds.filter((id) => id !== optionId)
        : [...current.selectedMarketplaceOptionIds, optionId],
    }));
  };

  const addCustomOption = (groupId: string) => {
    const value = groupInputValues[groupId]?.trim();
    if (!value) {
      return;
    }

    const existingCustomOption = customGroupOptions[groupId]?.find(
      (option) => option.label.toLowerCase() === value.toLowerCase()
    );

    if (existingCustomOption) {
      setSellerOnboardingState((current) => ({
        ...current,
        selectedMarketplaceOptionIds: current.selectedMarketplaceOptionIds.includes(
          existingCustomOption.id
        )
          ? current.selectedMarketplaceOptionIds
          : [...current.selectedMarketplaceOptionIds, existingCustomOption.id],
        marketplaceGroupInputValues: {
          ...current.marketplaceGroupInputValues,
          [groupId]: '',
        },
      }));
      return;
    }

    const customOptionId = `${groupId}-custom-${value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}-${Date.now()}`;

    setSellerOnboardingState((current) => ({
      ...current,
      customMarketplaceOptions: {
        ...current.customMarketplaceOptions,
        [groupId]: [
          ...(current.customMarketplaceOptions[groupId] ?? []),
          { id: customOptionId, label: value },
        ],
      },
      selectedMarketplaceOptionIds: [
        ...current.selectedMarketplaceOptionIds,
        customOptionId,
      ],
      marketplaceGroupInputValues: {
        ...current.marketplaceGroupInputValues,
        [groupId]: '',
      },
    }));
  };

  const canContinue = selectedOptionIds.length > 0;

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
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.heading}>Where else do you sell?</Text>
          <Text style={styles.subheading}>
            Select any platforms, marketplaces, or channels you use today.
          </Text>

          {marketplaceGroups.map((group) => (
            <View key={group.id} style={styles.group}>
              <Text style={styles.groupTitle}>{group.title}</Text>
              <View style={styles.chipsWrap}>
                {(() => {
                  const customOptions = customGroupOptions[group.id] ?? [];
                  const otherOption = group.options.find(
                    (option) => option.label === 'Other'
                  );
                  const standardOptions = group.options.filter(
                    (option) => option.id !== otherOption?.id
                  );
                  const orderedOptions = otherOption
                    ? [...standardOptions, ...customOptions, otherOption]
                    : [...standardOptions, ...customOptions];

                  return orderedOptions.map((option) => {
                    const isSelected = selectedOptionIds.includes(option.id);
                    const isOtherOption = option.label === 'Other';

                    return (
                      <SelectablePill
                        key={option.id}
                        onPress={() => toggleOption(option.id)}
                        label={option.label}
                        selected={isSelected}
                        activeVariant={isOtherOption ? 'outlined' : 'filled'}
                      />
                    );
                  });
                })()}
              </View>

              {group.showInput &&
              selectedOptionIds.includes(
                group.options.find((option) => option.label === 'Other')?.id ?? ''
              ) ? (
                <View style={styles.inputRow}>
                  <TextInput
                    autoCorrect={false}
                    onChangeText={(value) =>
                      setSellerOnboardingState((current) => ({
                        ...current,
                        marketplaceGroupInputValues: {
                          ...current.marketplaceGroupInputValues,
                          [group.id]: value,
                        },
                      }))
                    }
                    onSubmitEditing={() => addCustomOption(group.id)}
                    placeholder={group.inputPlaceholder}
                    placeholderTextColor="#9B9B9B"
                    style={styles.input}
                    value={groupInputValues[group.id] ?? ''}
                  />
                  <Pressable
                    accessibilityRole="button"
                      accessibilityLabel="Add custom marketplace"
                    disabled={!groupInputValues[group.id]?.trim()}
                    onPress={() => addCustomOption(group.id)}
                    style={[
                      styles.addButton,
                      !groupInputValues[group.id]?.trim() && styles.addButtonDisabled,
                    ]}
                  >
                    <Text style={styles.addButtonText}>Add</Text>
                  </Pressable>
                </View>
              ) : null}
            </View>
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <OnboardingPrimaryButton
            label="Continue"
            onPress={onContinue}
            disabled={!canContinue}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { flex: 1 },
  contentContainer: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
  },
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
  group: { marginTop: 42 },
  groupTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 24,
    lineHeight: 26,
    color: '#101010',
  },
  chipsWrap: {
    marginTop: 14,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  inputRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    height: 48,
    borderRadius: 16,
    padding: 14,
    backgroundColor: '#F9FAFB',
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#F2F4F7',
    color: '#888',
  },
  addButton: {
    height: 48,
    paddingHorizontal: 18,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2EB8AB',
  },
  addButtonDisabled: {
    opacity: 0.45,
  },
  addButtonText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    color: '#FFFFFF',
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
});
