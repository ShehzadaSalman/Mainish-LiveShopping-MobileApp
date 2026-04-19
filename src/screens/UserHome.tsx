import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { UserHomeNavBar, UserHomeNavItemId } from './userHome/UserHomeNavBar';
import { SearchScreen } from './userHome/SearchScreen';
import { RecommendedAllScreen } from './userHome/RecommendedAllScreen';
import { WatchStreamScreen } from './WatchStreamScreen';
import { HomeTopBar } from '../components/userHome/HomeTopBar';
import { CategoryPillsBar } from '../components/userHome/CategoryPillsBar';
import { SectionHeader } from '../components/userHome/SectionHeader';
import { VideoCardItem } from '../components/userHome/VideoCardItem';
import { GrowYourBusinessBanner } from '../components/userHome/GrowYourBusinessBanner';
import { CategoryCard } from '../components/CategoryCard';
import {
  CATEGORY_PILLS,
  TOP_CATEGORIES,
  RECOMMENDED_CARDS,
  FOLLOWING_CARDS,
} from './userHome/userHomeData';

type UserHomeProps = {
  onContinue?: () => void;
};

export function UserHome({ onContinue: _onContinue }: UserHomeProps) {
  const [activeCategory, setActiveCategory] = useState('for-you');
  const [showSearch, setShowSearch] = useState(false);
  const [showRecommendedAll, setShowRecommendedAll] = useState(false);
  const [showWatchStream, setShowWatchStream] = useState(false);

  const goHome = () => {
    setShowSearch(false);
    setShowRecommendedAll(false);
    setShowWatchStream(false);
  };

  const handleNavTabPress = (id: UserHomeNavItemId) => {
    if (id === 'for-you') setShowWatchStream(true);
    if (id === 'home') goHome();
  };

  if (showWatchStream) {
    return <WatchStreamScreen onBack={() => setShowWatchStream(false)} />;
  }

  if (showSearch) {
    return <SearchScreen onCancel={() => setShowSearch(false)} />;
  }

  if (showRecommendedAll) {
    return (
      <RecommendedAllScreen
        onBack={() => setShowRecommendedAll(false)}
        onCardPress={() => setShowWatchStream(true)}
        onNavTabPress={handleNavTabPress}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.screen}>
        <HomeTopBar onSearchPress={() => setShowSearch(true)} />

        <CategoryPillsBar
          pills={CATEGORY_PILLS}
          activeId={activeCategory}
          onSelect={setActiveCategory}
        />

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

          {/* Recommended */}
          <View style={styles.section}>
            <SectionHeader
              title="Recommended"
              titleStyle={styles.sectionTitle}
              indicatorColor="#2EB8AB"
              onViewAll={() => setShowRecommendedAll(true)}
            />
            <View style={styles.spacerSm} />
            <View style={styles.recommendedGrid}>
              <View style={styles.recommendedRow}>
                <VideoCardItem card={RECOMMENDED_CARDS[0]} containerStyle={styles.gridCard} onPress={() => setShowWatchStream(true)} />
                <VideoCardItem card={RECOMMENDED_CARDS[1]} containerStyle={styles.gridCard} onPress={() => setShowWatchStream(true)} />
              </View>
              <View style={styles.recommendedRow}>
                <VideoCardItem card={RECOMMENDED_CARDS[2]} containerStyle={styles.gridCard} onPress={() => setShowWatchStream(true)} />
                <VideoCardItem card={RECOMMENDED_CARDS[3]} containerStyle={styles.gridCard} onPress={() => setShowWatchStream(true)} />
              </View>
            </View>
          </View>

          {/* Top Categories */}
          <View style={styles.section}>
            <SectionHeader title="Top Categories" titleStyle={styles.sectionTitle} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesRow}
            >
              {TOP_CATEGORIES.map((cat) => (
                <CategoryCard key={cat.id} label={cat.label} Icon={cat.Icon} variant="primary" />
              ))}
            </ScrollView>
          </View>

          {/* Following */}
          <View style={styles.section}>
            <SectionHeader title="Following" titleStyle={styles.sectionTitle} indicatorColor="#2EB8AB" />
            <View style={styles.spacerSm} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cardsRow}
            >
              {FOLLOWING_CARDS.map((card) => (
                <VideoCardItem key={card.id} card={card} containerStyle={styles.carouselCard} onPress={() => setShowWatchStream(true)} />
              ))}
            </ScrollView>
          </View>

          <GrowYourBusinessBanner />

          <View style={styles.spacerLg} />
        </ScrollView>

        <UserHomeNavBar activeTab="home" onTabPress={handleNavTabPress} />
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
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 30,
  },
  sectionTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 18,
    lineHeight: 22,
  },
  recommendedGrid: {
    gap: 12,
  },
  recommendedRow: {
    flexDirection: 'row',
    gap: 12,
  },
  gridCard: {
    flex: 1,
  },
  cardsRow: {
    paddingRight: 16,
  },
  carouselCard: {
    width: 148,
    marginRight: 10,
  },
  categoriesRow: {
    paddingRight: 16,
    gap: 14,
  },
  spacerSm: {
    height: 13,
  },
  spacerLg: {
    height: 24,
  },
});
