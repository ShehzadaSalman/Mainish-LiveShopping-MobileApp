import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OnboardingHeader } from '../../components/onboarding/OnboardingHeader';
import { OnboardingPrimaryButton } from '../../components/onboarding/OnboardingPrimaryButton';
import { SelectablePill } from '../../components/onboarding/SelectablePill';
import { sellerLiveStreamHours } from '../../constants/sellerLiveStreamHours';
import { useSellerOnboarding } from '../../context/SellerOnboardingContext';
import type { OnboardingScreenProps } from '../../types/onboarding';

export function SellerLiveStreamHoursScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
  const { sellerOnboardingState, setSellerOnboardingState } = useSellerOnboarding();
  const { selectedLiveStreamHoursId: selectedHoursId } = sellerOnboardingState;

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
          <Text style={styles.heading}>How many hours will you live stream in a week?</Text>
          <Text style={styles.subheading}>
            This includes live shows and shoppable videos created by you, your team, or Hosts selling your products for you.
          </Text>

          <View style={styles.chipsWrap}>
            {sellerLiveStreamHours.map((item) => (
              <SelectablePill
                key={item.id}
                label={item.label}
                onPress={() =>
                  setSellerOnboardingState((current) => ({
                    ...current,
                    selectedLiveStreamHoursId: item.id,
                  }))
                }
                selected={item.id === selectedHoursId}
              />
            ))}
          </View>
        </ScrollView>
        <View style={styles.footer}>
          <OnboardingPrimaryButton label="Continue" onPress={onContinue} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  contentContainer: { paddingHorizontal: 20, paddingTop: 28, paddingBottom: 24 },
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
  chipsWrap: { marginTop: 26, flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  footer: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16, backgroundColor: '#FFFFFF' },
});
