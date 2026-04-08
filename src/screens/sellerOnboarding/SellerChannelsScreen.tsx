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
import { sellerChannels } from '../../constants/sellerChannels';
import { useSellerOnboarding } from '../../context/SellerOnboardingContext';
import type { OnboardingScreenProps } from '../../types/onboarding';

export function SellerChannelsScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
  const { sellerOnboardingState, setSellerOnboardingState } = useSellerOnboarding();
  const { selectedChannelIds, websiteUrl } = sellerOnboardingState;

  const toggleChannel = (channelId: string) => {
    setSellerOnboardingState((current) => ({
      ...current,
      selectedChannelIds: current.selectedChannelIds.includes(channelId)
        ? current.selectedChannelIds.filter((id) => id !== channelId)
        : [...current.selectedChannelIds, channelId],
    }));
  };

  const isWebsiteSelected = selectedChannelIds.includes('website');
  const canContinue =
    selectedChannelIds.length > 0 &&
    (!isWebsiteSelected || websiteUrl.trim().length > 0);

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
          <Text style={styles.heading}>Where are you currently selling?</Text>
          <Text style={styles.subheading}>
            You can select more than 1 options
          </Text>

          <View style={styles.list}>
            {sellerChannels.map((channel) => {
              const isSelected = selectedChannelIds.includes(channel.id);
              const showsWebsiteInput = channel.id === 'website' && isSelected;

              return (
                <SelectableOptionCard
                  key={channel.id}
                  onPress={() => toggleChannel(channel.id)}
                  label={channel.label}
                  selected={isSelected}
                  showInputField={showsWebsiteInput}
                  inputProps={
                    showsWebsiteInput
                      ? {
                          autoCapitalize: 'none',
                          autoCorrect: false,
                          keyboardType: 'url',
                        onChangeText: (value) =>
                          setSellerOnboardingState((current) => ({
                            ...current,
                            websiteUrl: value,
                          })),
                          placeholder: channel.placeholder,
                          value: websiteUrl,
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
    gap: 14,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
});
