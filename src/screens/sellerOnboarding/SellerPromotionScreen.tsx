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
import { SelectableOptionCard } from '../../components/onboarding/SelectableOptionCard';
import { sellerPromotionChannels } from '../../constants/sellerPromotionChannels';
import { useSellerOnboarding } from '../../context/SellerOnboardingContext';
import type { OnboardingScreenProps } from '../../types/onboarding';

export function SellerPromotionScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
  const { sellerOnboardingState, setSellerOnboardingState } = useSellerOnboarding();
  const {
    selectedPromotionChannelIds: selectedChannelIds,
    promotionChannelInputs: channelInputs,
  } = sellerOnboardingState;

  const toggleChannel = (channelId: string) => {
    setSellerOnboardingState((current) => {
      const isSelected = current.selectedPromotionChannelIds.includes(channelId);

      if (channelId === 'none') {
        return {
          ...current,
          selectedPromotionChannelIds: isSelected ? [] : ['none'],
        };
      }

      const nextSelectedChannelIds = isSelected
        ? current.selectedPromotionChannelIds.filter((id) => id !== channelId)
        : [
            ...current.selectedPromotionChannelIds.filter((id) => id !== 'none'),
            channelId,
          ];

      return {
        ...current,
        selectedPromotionChannelIds: nextSelectedChannelIds,
      };
    });
  };

  const updateChannelInput = (channelId: string, value: string) => {
    setSellerOnboardingState((current) => ({
      ...current,
      promotionChannelInputs: {
        ...current.promotionChannelInputs,
        [channelId]: value,
      },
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
              const shouldShowInput = isSelected && channel.id !== 'none';

              return (
                <SelectableOptionCard
                  key={channel.id}
                  label={channel.label}
                  selected={isSelected}
                  onPress={() => toggleChannel(channel.id)}
                  showInputField={shouldShowInput}
                  inputProps={
                    shouldShowInput
                      ? {
                          autoCapitalize: 'none',
                          autoCorrect: false,
                          onChangeText: (value) =>
                            updateChannelInput(channel.id, value),
                          placeholder:
                            channel.id === 'other'
                              ? 'Enter promotion channel'
                              : `Enter ${channel.label} handle`,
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
