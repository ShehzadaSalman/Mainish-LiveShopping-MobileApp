import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

import { OnboardingHeader } from '../../components/onboarding/OnboardingHeader';
import { OnboardingPrimaryButton } from '../../components/onboarding/OnboardingPrimaryButton';
import { SelectableOptionCard } from '../../components/onboarding/SelectableOptionCard';
import { sellerRevenueRanges } from '../../constants/sellerRevenueRanges';
import type { OnboardingScreenProps } from '../../types/onboarding';

export function SellerRevenueScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
  const [selectedRevenueId, setSelectedRevenueId] = useState<string | undefined>(
    sellerRevenueRanges.find((item) => item.selected)?.id
  );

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
          <Text style={styles.heading}>What&apos;s your average monthly revenue?</Text>
          <Text style={styles.subheading}>
            This helps us understand how to support your business on MAINish
          </Text>

          <View style={styles.list}>
            {sellerRevenueRanges.map((item) => (
              <SelectableOptionCard
                key={item.id}
                label={item.label}
                onPress={() => setSelectedRevenueId(item.id)}
                selected={item.id === selectedRevenueId}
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
  list: { marginTop: 42, gap: 14 },
  footer: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16, backgroundColor: '#FFFFFF' },
});
