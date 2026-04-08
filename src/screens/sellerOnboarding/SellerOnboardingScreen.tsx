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
import { sellerBenefits } from '../../constants/sellerBenefits';
import type { OnboardingScreenProps } from '../../types/onboarding';

export function SellerOnboardingScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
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
          <Text style={styles.heading}>Ready to Sell on MAINish?</Text>
          <Text style={styles.subheading}>
            Join the exclusive MAINish ecosystem that gives you uniquely
            powerful tools designed to scale your business.
          </Text>

          <View style={styles.cardGrid}>
            {sellerBenefits.map((benefit) => (
              <View key={benefit.title} style={styles.card}>
                <View style={styles.iconBadge}>
                  <benefit.Icon width={20} height={20} />
                </View>
                <Text style={styles.cardTitle}>{benefit.title}</Text>
                <Text style={styles.cardDescription}>{benefit.description}</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <OnboardingPrimaryButton
            label="Continue"
            onPress={onContinue}
            backgroundColor="#E8453C"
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
    maxWidth: 330,
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 48,
    lineHeight: 48,
    letterSpacing: 0,
    color: '#101010',
  },
  subheading: {
    marginTop: 18,
    maxWidth: 330,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#101010',
  },
  cardGrid: {
    marginTop: 28,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 7,
  },
  card: {
    width: '49%',
    minHeight: 190,
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 18,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F2F4F7',
    backgroundColor: '#FCFCFD',
  },
  iconBadge: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    padding:9,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    backgroundColor: '#FFFFFF',
  },
  cardTitle: {
    marginTop: 16,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 16,
    color: '#101010',
  },
  cardDescription: {
    marginTop: 7,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 10,
    lineHeight: 14,
    color: '#475467',
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
});
