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
import { SelectableOptionCard } from '../../components/onboarding/SelectableOptionCard';
import { sellerPromotionChannels } from '../../constants/sellerPromotionChannels';
import type { OnboardingScreenProps } from '../../types/onboarding';

export function SellerPromotionScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
  const [selectedChannelIds, setSelectedChannelIds] = useState<string[]>(
    sellerPromotionChannels
      .filter((channel) => channel.selected)
      .map((channel) => channel.id)
  );
  const [channelInputs, setChannelInputs] = useState<Record<string, string>>(
    Object.fromEntries(
      sellerPromotionChannels
        .filter(
          (channel): channel is (typeof sellerPromotionChannels)[number] & {
            value: string;
          } => channel.hasInput && 'value' in channel && typeof channel.value === 'string'
        )
        .map((channel) => [channel.id, channel.value])
    )
  );

  const toggleChannel = (channelId: string) => {
    setSelectedChannelIds((current) =>
      current.includes(channelId)
        ? current.filter((id) => id !== channelId)
        : [...current, channelId]
    );
  };

  const updateChannelInput = (channelId: string, value: string) => {
    setChannelInputs((current) => ({
      ...current,
      [channelId]: value,
    }));
  };

  const canContinue = selectedChannelIds.length > 0;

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
          <Text style={styles.heading}>How are you promoting your business?</Text>
          <Text style={styles.subheading}>
            You can select more than 1 options
          </Text>

          <View style={styles.list}>
            {sellerPromotionChannels.map((channel) => {
              const isSelected = selectedChannelIds.includes(channel.id);

              return (
                <SelectableOptionCard
                  key={channel.id}
                  label={channel.label}
                  selected={isSelected}
                  onPress={() => toggleChannel(channel.id)}
                  showInputField={channel.hasInput && isSelected}
                  inputProps={
                    channel.hasInput && isSelected
                      ? {
                          onChangeText: (value) =>
                            updateChannelInput(channel.id, value),
                          value: channelInputs[channel.id] ?? '',
                        }
                      : undefined
                  }
                />
              );
            })}
          </View>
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
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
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
  list: {
    marginTop: 42,
    gap: 16,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
});
