import { useState, useCallback } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { OnboardingHeader } from '../components/onboarding/OnboardingHeader';
import { OnboardingPrimaryButton } from '../components/onboarding/OnboardingPrimaryButton';
import { InterestCard } from '../components/onboarding/InterestCard';
import { DeepInterestsScreen } from './DeepInterestsScreen';
import { BUYER_INTERESTS, type Interest } from '../constants/buyerInterests';

const MIN_SELECTIONS = 3;

type InterestsScreenProps = {
  progress?: number;
  onBack: () => void;
  onContinue: (selections: Record<string, string[]>) => void;
};

function ListHeader() {
  return (
    <View style={styles.titleBlock}>
      <Text style={styles.title}>What are you{'\n'}into?</Text>
      <Text style={styles.subtitle}>
        Pick atleast {MIN_SELECTIONS} interests to personalize your shopping feed
      </Text>
    </View>
  );
}

export function InterestsScreen({
  progress = 40,
  onBack,
  onContinue,
}: InterestsScreenProps) {
  // category id → set of selected sub-interest ids
  const [selections, setSelections] = useState<Record<string, Set<string>>>({});
  const [activeCategory, setActiveCategory] = useState<Interest | null>(null);

  const totalSelected = Object.values(selections).reduce(
    (sum, set) => sum + set.size,
    0,
  );

  const handleCardPress = useCallback((interest: Interest) => {
    setActiveCategory(interest);
  }, []);

  const handleDeepDone = useCallback((categoryId: string, selected: Set<string>) => {
    setSelections(prev => ({ ...prev, [categoryId]: selected }));
    setActiveCategory(null);
  }, []);

  if (activeCategory) {
    return (
      <DeepInterestsScreen
        interest={activeCategory}
        initialSelected={selections[activeCategory.id] ?? new Set()}
        onDone={(selected) => handleDeepDone(activeCategory.id, selected)}
        onBack={() => setActiveCategory(null)}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.screen}>
        <OnboardingHeader
          canGoBack
          onBack={onBack}
          progress={progress}
          progressLabel={`${progress}%`}
        />

        <FlatList
          data={BUYER_INTERESTS}
          keyExtractor={item => item.id}
          numColumns={2}
          ListHeaderComponent={<ListHeader />}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <InterestCard
              interest={item}
              selectedCount={selections[item.id]?.size ?? 0}
              onPress={() => handleCardPress(item)}
            />
          )}
        />

        <View style={styles.footer}>
          <OnboardingPrimaryButton
            label="Continue"
            onPress={() => {
              const result: Record<string, string[]> = {};
              for (const [id, set] of Object.entries(selections)) {
                result[id] = [...set];
              }
              onContinue(result);
            }}
            disabled={totalSelected < MIN_SELECTIONS}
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
  },
  titleBlock: {
    paddingBottom: 20,
    gap: 10,
  },
  title: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 34,
    lineHeight: 34,
    letterSpacing: -0.68,
    color: '#000000',
  },
  subtitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#888888',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 12,
    gap: 12,
  },
  row: {
    gap: 12,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
});
