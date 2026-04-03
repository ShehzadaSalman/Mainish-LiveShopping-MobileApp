import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { OnboardingHeader } from '../../components/onboarding/OnboardingHeader';
import { OnboardingPrimaryButton } from '../../components/onboarding/OnboardingPrimaryButton';
import { SelectablePill } from '../../components/onboarding/SelectablePill';
import { marketplaceGroups } from '../../constants/sellerMarketplaces';
import type { OnboardingScreenProps } from '../../types/onboarding';

export function SellerMarketplacesScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
  const [selectedOptionIds, setSelectedOptionIds] = useState<string[]>([]);
  const [groupInputValues, setGroupInputValues] = useState<Record<string, string>>({});
  const [customGroupOptions, setCustomGroupOptions] = useState<
    Record<string, Array<{ id: string; label: string }>>
  >({});

  const toggleOption = (optionId: string) => {
    setSelectedOptionIds((current) =>
      current.includes(optionId)
        ? current.filter((id) => id !== optionId)
        : [...current, optionId]
    );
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
      setSelectedOptionIds((current) =>
        current.includes(existingCustomOption.id)
          ? current
          : [...current, existingCustomOption.id]
      );
      setGroupInputValues((current) => ({ ...current, [groupId]: '' }));
      return;
    }

    const customOptionId = `${groupId}-custom-${value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}-${Date.now()}`;

    setCustomGroupOptions((current) => ({
      ...current,
      [groupId]: [...(current[groupId] ?? []), { id: customOptionId, label: value }],
    }));
    setSelectedOptionIds((current) => [...current, customOptionId]);
    setGroupInputValues((current) => ({ ...current, [groupId]: '' }));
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
                {[...group.options, ...(customGroupOptions[group.id] ?? [])].map(
                  (option) => {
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
                  }
                )}
              </View>

              {group.showInput &&
              selectedOptionIds.includes(
                group.options.find((option) => option.label === 'Other')?.id ?? ''
              ) ? (
                <View style={styles.inputRow}>
                  <TextInput
                    autoCorrect={false}
                    onChangeText={(value) =>
                      setGroupInputValues((current) => ({
                        ...current,
                        [group.id]: value,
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
