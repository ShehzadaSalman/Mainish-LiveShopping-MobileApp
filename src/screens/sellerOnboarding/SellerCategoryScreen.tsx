import { StatusBar } from 'expo-status-bar';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SparklesIcon } from '../../components/icons/SparklesIcon';
import { sellerCategories } from '../../constants/sellerCategories';
import { OnboardingHeader } from '../../components/onboarding/OnboardingHeader';
import { OnboardingPrimaryButton } from '../../components/onboarding/OnboardingPrimaryButton';
import { useSellerOnboarding } from '../../context/SellerOnboardingContext';
import type { OnboardingScreenProps } from '../../types/onboarding';

export function SellerCategoryScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
  const { sellerOnboardingState, setSellerOnboardingState } = useSellerOnboarding();
  const { selectedCategoryId } = sellerOnboardingState;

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
          <Text style={styles.heading}>
            What category will you mostly sell in?
          </Text>

          <View style={styles.grid}>
            {sellerCategories.map((category) => {
              const isSelected = category.id === selectedCategoryId;

              return (
                <Pressable
                  key={category.id}
                  accessibilityRole="button"
                  accessibilityLabel={category.title}
                  accessibilityState={{ selected: isSelected }}
                  onPress={() =>
                    setSellerOnboardingState((current) => ({
                      ...current,
                      selectedCategoryId: category.id,
                    }))
                  }
                  style={[
                    styles.card,
                    isSelected ? styles.cardSelected : styles.cardDefault,
                  ]}
                >
                  <SparklesIcon
                    width={32}
                    height={32}
                    color={
                      isSelected
                        ? styles.cardIconSelected.color
                        : styles.cardIconDefault.color
                    }
                  />
                  <Text style={styles.cardTitle}>{category.title}</Text>
                  <Text style={styles.cardMeta}>{category.following}</Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <OnboardingPrimaryButton
            label="Select Subcategory"
            onPress={onContinue}
            disabled={!selectedCategoryId}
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
    maxWidth: 325,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 44,
    lineHeight: 48,
    letterSpacing: 0,
    color: '#101010',
  },
  grid: {
    marginTop: 42,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
  },
  card: {
    width: '48%',
    minHeight: 134,
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  cardSelected: {
    borderColor: '#2EB8AB',
    backgroundColor: '#EAF8F7',
  },
  cardDefault: {
    borderColor: '#F2F4F7',
    backgroundColor: '#FFFFFF',
  },
  cardIconSelected: {
    color: '#27C4BE',
  },
  cardIconDefault: {
    color: '#101010',
  },
  cardTitle: {
    marginTop: 12,
    textAlign: 'center',
    fontFamily: 'WorkSans_500Medium',
    fontSize: 12,
    lineHeight: 14,
    color: '#101010',
  },
  cardMeta: {
    marginTop: 1,
    textAlign: 'center',
    fontFamily: 'WorkSans_500Medium',
    fontSize: 10,
    color: '#565D6D99',
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
});
