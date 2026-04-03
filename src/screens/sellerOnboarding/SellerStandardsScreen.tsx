import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import TickCircleIcon from '../../../assets/icons/tick-circle.svg';
import WarningCircleIcon from '../../../assets/icons/warning-circle.svg';
import { sellerStandards } from '../../constants/sellerStandards';
import { OnboardingHeader } from '../../components/onboarding/OnboardingHeader';
import { OnboardingPrimaryButton } from '../../components/onboarding/OnboardingPrimaryButton';
import type { OnboardingScreenProps } from '../../types/onboarding';

export function SellerStandardsScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
  const [hasAcceptedStandards, setHasAcceptedStandards] = useState(false);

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
          <Text style={styles.heading}>Seller Standards</Text>
          <Text style={styles.subheading}>
            We follow some guidelines to ensure a healthy environment for our
            buyers and the whole seller community
          </Text>

          <View style={styles.standardsList}>
            {sellerStandards.map((standard) => (
              <View key={standard} style={styles.standardCard}>
                <View style={styles.checkIcon}>
                  <TickCircleIcon width={24} height={24} />
                </View>
                <Text style={styles.standardText}>{standard}</Text>
              </View>
            ))}
          </View>

          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: hasAcceptedStandards }}
            onPress={() => setHasAcceptedStandards((current) => !current)}
            style={styles.agreementRow}
          >
            <View
              style={[
                styles.checkbox,
                hasAcceptedStandards && styles.checkboxChecked,
              ]}
            >
              {hasAcceptedStandards ? (
                <Text style={styles.checkboxMark}>✓</Text>
              ) : null}
            </View>
            <Text style={styles.agreementText}>
              I understand and agree to MAINish&apos;s Seller standards, Seller
              Terms, and Community Guidelines
            </Text>
          </Pressable>

          <View style={styles.noticeCard}>
            <View style={styles.noticeIcon}>
              <WarningCircleIcon width={24} height={24} />
            </View>
            <Text style={styles.noticeText}>
              MAINish Seller program is currently available to US residents
              only.
            </Text>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <OnboardingPrimaryButton
            label="Get Started"
            onPress={onContinue}
            disabled={!hasAcceptedStandards}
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
  standardsList: {
    marginTop: 28,
    gap: 8,
  },
  standardCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    paddingLeft: 14,
    paddingRight:36,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D5F1EE',
    backgroundColor: '#EAF8F7',
  },
  checkIcon: {
    width: 24,
    height: 24,
    marginTop: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  standardText: {
    flex: 1,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 18,
    color: '#101010',
  },
  agreementRow: {
    marginTop: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkbox: {
    width: 24,
    height: 24,
    marginTop: 0,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#E8453C',
    backgroundColor: '#FFFFFF',
  },
  checkboxChecked: {
    backgroundColor: '#fff',
  },
  checkboxMark: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    color: '#E8453C',
  },
  agreementText: {
    flex: 1,
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    lineHeight: 18, 
    color: '#101010',
  },
  noticeCard: {
    marginTop: 35,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingLeft: 14,
    paddingRight: 48,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: '#FF825F33',
  },
  noticeIcon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noticeText: {
    flex: 1,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: '#611C05',
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
});
