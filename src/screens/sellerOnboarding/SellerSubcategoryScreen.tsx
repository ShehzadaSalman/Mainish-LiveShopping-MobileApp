import { StatusBar } from 'expo-status-bar';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OnboardingHeader } from '../../components/onboarding/OnboardingHeader';
import { OnboardingPill } from '../../components/onboarding/OnboardingPill';
import { OnboardingPrimaryButton } from '../../components/onboarding/OnboardingPrimaryButton';
import PeopleIcon from '../../../assets/icons/people.svg';
import WhiteTickIcon from '../../../assets/icons/white-tick.svg';
import PlaceholderImage from '../../../assets/placeholder.png';
import { sellerSubcategories } from '../../constants/sellerSubcategories';
import { useSellerOnboarding } from '../../context/SellerOnboardingContext';
import type { OnboardingScreenProps } from '../../types/onboarding';

export function SellerSubcategoryScreen({
  canGoBack,
  onBack,
  onContinue,
  progress,
  progressLabel,
}: OnboardingScreenProps) {
  const { sellerOnboardingState, setSellerOnboardingState } = useSellerOnboarding();
  const { selectedSubcategoryIds } = sellerOnboardingState;

  const toggleSubcategory = (subcategoryId: string) => {
    setSellerOnboardingState((current) => {
      if (current.selectedSubcategoryIds.includes(subcategoryId)) {
        return {
          ...current,
          selectedSubcategoryIds: current.selectedSubcategoryIds.filter(
            (id) => id !== subcategoryId
          ),
        };
      }

      if (current.selectedSubcategoryIds.length >= 3) {
        return current;
      }

      return {
        ...current,
        selectedSubcategoryIds: [...current.selectedSubcategoryIds, subcategoryId],
      };
    });
  };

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
          <Text style={styles.heading}>Which sub-category best fits?</Text>
          <Text style={styles.subheading}>Select upto 3 options</Text>

          <Text style={styles.sectionLabel}>Fashion</Text>

          <View style={styles.list}>
            {sellerSubcategories.map((subcategory) => {
              const isSelected = selectedSubcategoryIds.includes(subcategory.id);

              return (
                <Pressable
                  key={subcategory.id}
                  accessibilityRole="button"
                  accessibilityLabel={subcategory.title}
                  accessibilityState={{ selected: isSelected }}
                  onPress={() => toggleSubcategory(subcategory.id)}
                  style={[
                    styles.card,
                    isSelected ? styles.cardSelected : styles.cardDefault,
                  ]}
                >
                  <View style={styles.cardLeft}>
                    <Image
                      source={PlaceholderImage}
                      style={styles.thumbnail}
                      resizeMode="cover"
                    />
                    <View style={styles.copy}>
                      <View style={styles.titleRow}>
                        <Text
                          style={[
                            styles.cardTitle,
                            isSelected && styles.cardTitleSelected,
                          ]}
                        >
                          {subcategory.title}
                        </Text>
                        {subcategory.popular ? (
                          <OnboardingPill
                            label="Popular"
                            borderColor={isSelected ? '#FFFFFF' : '#27C4BE'}
                          />
                        ) : null}
                      </View>
                      <View style={styles.cardMetaRow}>
                        <PeopleIcon width={12} height={12} />
                        <Text style={styles.cardMeta}>{subcategory.following}</Text>
                      </View>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.selectionCircle,
                      isSelected
                        ? styles.selectionCircleSelected
                        : styles.selectionCircleDefault,
                    ]}
                  >
                    {isSelected ? (
                      <WhiteTickIcon width={9} height={7} />
                    ) : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Text style={styles.selectionText}>
            {selectedSubcategoryIds.length}/3 selected
          </Text>
          <View style={styles.buttonWrap}>
            <OnboardingPrimaryButton
              label="Continue"
              onPress={onContinue}
              disabled={selectedSubcategoryIds.length === 0}
            />
          </View>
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
  sectionLabel: {
    marginTop: 42,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 24,
    color: '#101010',
  },
  list: {
    marginTop: 14,
    gap: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent : 'space-between',
    minHeight: 64,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: '#2EB8AB',
    backgroundColor: '#EAF8F7',
  },
  cardDefault: {
    borderColor: '#F2F4F7',
    backgroundColor: '#FCFCFD',
  },
  cardLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  thumbnail: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: '#F5F1EB',
    overflow: 'hidden',
  },
  copy: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    color: '#101010',
  },
  cardTitleSelected: {
    color: '#2EB8AB',
  },
  cardMetaRow: {
    marginTop: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cardMeta: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 10,
    color: '#6E7784',
  },
  selectionCircle: {
    width: 20,
    height: 20,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    marginLeft: 12,
  },
  selectionCircleSelected: {
    borderColor: '#2EB8AB',
    backgroundColor: '#2EB8AB',
  },
  selectionCircleDefault: {
    borderColor: '#D0D5DD',
    backgroundColor: '#FFFFFF',
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  selectionText: {
    flex: 1,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0,
    color: '#000000',
  },
  buttonWrap: {
    minWidth: 106,
  },
});
