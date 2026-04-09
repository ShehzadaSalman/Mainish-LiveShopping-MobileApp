import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { OnboardingHeader } from '../../components/onboarding/OnboardingHeader';
import { OnboardingPrimaryButton } from '../../components/onboarding/OnboardingPrimaryButton';
import { FavoriteCategoryCard } from '../../components/onboarding/FavoriteCategoryCard';
import { sellerCategories } from '../../constants/sellerCategories';
import type { OnboardingScreenProps } from '../../types/onboarding';

const PlaceholderImage = require('../../../assets/placeholder.png');

export function SellerFavoriteCategoryScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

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
          <Text style={styles.heading}>What's your favorite category?</Text>

          <View style={styles.list}>
            {sellerCategories.map((category) => (
              <FavoriteCategoryCard
                key={category.id}
                title={category.title}
                image={PlaceholderImage}
                selected={selectedId === category.id}
                onPress={() => setSelectedId(category.id)}
              />
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <OnboardingPrimaryButton
            label="Continue"
            onPress={onContinue}
            disabled={!selectedId}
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
    fontFamily: 'WorkSans_500Medium',
    fontSize: 44,
    lineHeight: 48,
    color: '#101010',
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
