import { useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';
import { OnboardingPrimaryButton } from '../components/onboarding/OnboardingPrimaryButton';
import type { Interest, SubInterest } from '../constants/buyerInterests';

function PeopleIcon() {
  return (
    <Svg width={15} height={14} viewBox="0 0 15 14" fill="none">
      <Path
        d="M10 5.5C11.1046 5.5 12 4.60457 12 3.5C12 2.39543 11.1046 1.5 10 1.5"
        stroke="#888888"
        strokeWidth={1.3}
        strokeLinecap="round"
      />
      <Path
        d="M11.5 10C12.5 10.3 13.5 10.8 13.5 11.5"
        stroke="#888888"
        strokeWidth={1.3}
        strokeLinecap="round"
      />
      <Path
        d="M6 8C7.65685 8 9 6.65685 9 5C9 3.34315 7.65685 2 6 2C4.34315 2 3 3.34315 3 5C3 6.65685 4.34315 8 6 8Z"
        stroke="#888888"
        strokeWidth={1.3}
        strokeLinecap="round"
      />
      <Path
        d="M1.5 12.5C1.5 10.567 3.51472 9 6 9C8.48528 9 10.5 10.567 10.5 12.5"
        stroke="#888888"
        strokeWidth={1.3}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function CheckIcon() {
  return (
    <Svg width={12} height={10} viewBox="0 0 12 10" fill="none">
      <Path
        d="M1 5L4.5 8.5L11 1.5"
        stroke="white"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function BackArrowIcon() {
  return (
    <Svg width={20} height={19} viewBox="0 0 20 19" fill="none">
      <Path
        d="M17.9167 9.25H1.25M1.25 9.25L9.25 1.25M1.25 9.25L9.25 17.25"
        stroke="#0C0C0C"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

type DeepInterestsScreenProps = {
  interest: Interest;
  initialSelected: Set<string>;
  onDone: (selected: Set<string>) => void;
  onBack: () => void;
};

type SubInterestRowProps = {
  item: SubInterest;
  image: Interest['image'];
  isSelected: boolean;
  onToggle: () => void;
};

function SubInterestRow({ item, image, isSelected, onToggle }: SubInterestRowProps) {
  return (
    <Pressable
      style={[styles.row, isSelected && styles.rowSelected]}
      onPress={onToggle}
    >
      <Image source={image} style={styles.rowImage} resizeMode="cover" />

      <View style={styles.rowContent}>
        <View style={styles.rowNameLine}>
          <Text style={[styles.rowName, isSelected && styles.rowNameSelected]} numberOfLines={1}>
            {item.name}
          </Text>
          {item.badge && (
            <View style={[styles.badge, item.badge === 'Trending' ? styles.badgeTrending : styles.badgePopular]}>
              <Text style={[styles.badgeText, item.badge === 'Trending' && styles.badgeTextWhite]}>
                {item.badge}
              </Text>
            </View>
          )}
        </View>
        <View style={styles.followingRow}>
          <PeopleIcon />
          <Text style={styles.followingText}>{item.following} following</Text>
        </View>
      </View>

      <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
        {isSelected && <CheckIcon />}
      </View>
    </Pressable>
  );
}

export function DeepInterestsScreen({
  interest,
  initialSelected,
  onDone,
  onBack,
}: DeepInterestsScreenProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set(initialSelected));
  const { height } = useWindowDimensions();

  const toggle = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <LinearGradient
      colors={['rgba(242, 154, 149, 0.512563)', '#FFFFFF', '#FFFFFF']}
      locations={[0, 0.2977, 1]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.root}
    >
      <StatusBar style="dark" />

      {/* Hero image (no background) */}
      <View style={[styles.hero, { height: height * 0.38 }]}>
        <Image
          source={interest.image}
          style={styles.heroImage}
          resizeMode="contain"
        />
      </View>

      {/* Back button (overlays hero) */}
      <SafeAreaView style={styles.backButtonArea} edges={['top']}>
        <Pressable style={styles.backButton} onPress={onBack} hitSlop={12}>
          <BackArrowIcon />
        </Pressable>
      </SafeAreaView>

      {/* Category title */}
      <View style={styles.titleBlock}>
        <Text style={styles.title}>{interest.name}</Text>
        <View style={styles.followingRow}>
          <PeopleIcon />
          <Text style={styles.titleFollowing}>
            {interest.subInterests[0]?.following ?? '8M'} following
          </Text>
        </View>
      </View>

      {/* Sub-interest list */}
      <FlatList
        data={interest.subInterests}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <SubInterestRow
            item={item}
            image={interest.image}
            isSelected={selected.has(item.id)}
            onToggle={() => toggle(item.id)}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      {/* Footer */}
      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <OnboardingPrimaryButton
          label="Done"
          onPress={() => onDone(selected)}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  hero: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 12,
  },
  heroImage: {
    width: '62%',
    aspectRatio: 1,
  },
  backButtonArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  backButton: {
    marginTop: 24,
    marginLeft: 24,
    padding: 4,
    alignSelf: 'flex-start',
  },
  titleBlock: {
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 8,
    gap: 6,
  },
  title: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 34,
    lineHeight: 34,
    letterSpacing: -0.68,
    color: '#000000',
  },
  followingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  titleFollowing: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    color: '#888888',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },
  separator: {
    height: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
    padding: 12,
  },
  rowSelected: {
    borderColor: '#2EB8AB',
    backgroundColor: '#F0FAFA',
  },
  rowImage: {
    width: 52,
    height: 52,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  rowContent: {
    flex: 1,
    gap: 5,
  },
  rowNameLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  rowName: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 15,
    color: '#101010',
  },
  rowNameSelected: {
    color: '#2EB8AB',
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgePopular: {
    borderWidth: 1,
    borderColor: '#2EB8AB',
    backgroundColor: '#FFFFFF',
  },
  badgeTrending: {
    backgroundColor: '#2EB8AB',
  },
  badgeText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 11,
    color: '#2EB8AB',
  },
  badgeTextWhite: {
    color: '#FFFFFF',
  },
  followingText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    color: '#888888',
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#2EB8AB',
    borderColor: '#2EB8AB',
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 8,
  },
});
