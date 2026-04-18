import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

import { UserHomeNavBar } from './userHome/UserHomeNavBar';
import { SearchScreen } from './userHome/SearchScreen';
import { CategoryCard } from '../components/CategoryCard';
import SearchIcon from '../../assets/icons/search.svg';
import BellIcon from '../../assets/icons/bell.svg';
import SimpleCartIcon from '../../assets/icons/simple-cart.svg';
import EyeIcon from '../../assets/icons/eye.svg';
import HeadphoneIcon from '../../assets/icons/primary-headphone.svg';
import ForYouIcon from '../../assets/icons/user.svg';
import SneakerIcon from '../../assets/icons/ph_sneaker-fill.svg';
import WatchIcon from '../../assets/icons/watch_tab.svg';
import ShirtIcon from '../../assets/icons/shirt.svg';
import PetsIcon from '../../assets/icons/pets.svg';


// ─── Data ────────────────────────────────────────────────────────────────────

const CATEGORY_PILLS = [
  { id: 'for-you', label: 'For You', Icon: ForYouIcon },
  { id: 'sneakers', label: 'Sneakers', Icon: SneakerIcon },
  { id: 'watches', label: 'Watches', Icon: WatchIcon },
  { id: 'jackets', label: 'Jackets', Icon: ShirtIcon },
  { id: 'pets', label: 'Pets', Icon: PetsIcon },
];

const CARD_THUMBNAIL = { uri: 'https://plus.unsplash.com/premium_photo-1684529266234-8a22e4df729b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' };

type VideoCard = {
  id: string;
  username: string;
  title: string;
  episode?: string;
  thumbnail: ImageSourcePropType;
  viewCount?: number;
  category?: string;
};

const RECOMMENDED_CARDS: VideoCard[] = [
  {
    id: '1',
    username: '@jake.peralta',
    title: '$1 Start Ladabu Doll\nClothes | Tons of free stuff',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 347,
    category: 'Watches',
  },
  {
    id: '2',
    username: '@thesequel_project',
    title: '$1 Start Ladabu Doll\nClothes | Tons of free stuff',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 212,
    category: 'Sneakers',
  },
  {
    id: '3',
    username: '@ItemExclusive',
    title: 'Watches for $50 flat | Buy 1 get 1 | Casino, Seiko...',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 530,
    category: 'Watches',
  },
  {
    id: '4',
    username: '@kicks_sneaker',
    title: 'Sneakers starting at just $9 | Free Sneakers | Nike...',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 189,
    category: 'Sneakers',
  },
];

const FOLLOWING_CARDS: VideoCard[] = [
  {
    id: '1',
    username: '@jake.peralta',
    title: '$1 Start Ladabu Doll\nClothes | Tons of free stuff',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 347,
    category: 'Watches',
  },
  {
    id: '2',
    username: '@jake.peralta',
    title: '$1 Start Ladabu Doll\nClothes | Tons of free stuff',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 212,
    category: 'Watches',
  },
  {
    id: '3',
    username: '@jake.peralta',
    title: '$1 Start Ladabu Doll\nClothes | Tons of free stuff',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 189,
    category: 'Watches',
  },
];

const TOP_CATEGORIES = [
  { id: 'headphones', label: 'Headphones', Icon: HeadphoneIcon },
  { id: 'tshirts', label: 'T-Shirts', Icon: HeadphoneIcon },
  { id: 'activewear', label: 'Activewear', Icon: HeadphoneIcon },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionHeader({
  title,
  onViewAll,
  titleStyle,
  indicatorColor,
}: {
  title: string;
  onViewAll?: () => void;
  titleStyle?: object;
  indicatorColor?: string;
}) {
  return (
    <View style={sectionHeaderStyles.row}>
      <View style={sectionHeaderStyles.titleRow}>
        {indicatorColor && (
          <View style={[sectionHeaderStyles.indicator, { backgroundColor: indicatorColor }]} />
        )}
        <Text style={[sectionHeaderStyles.title, titleStyle]}>{title}</Text>
      </View>
      <TouchableOpacity onPress={onViewAll}>
        <Text style={sectionHeaderStyles.viewAll}>View All</Text>
      </TouchableOpacity>
    </View>
  );
}

const sectionHeaderStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  indicator: {
    width: 16,
    height: 32,
    borderRadius: 4,
    marginRight: 4,
  },
  title: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 15,
    color: '#101010',
  },
  viewAll: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#0C0C0C',
    textAlignVertical: 'center',
  },
});

function VideoCardItem({ card, containerStyle }: { card: VideoCard; containerStyle?: object }) {
  return (
    <TouchableOpacity style={[videoCardStyles.card, containerStyle]} activeOpacity={0.85}>
      <View style={videoCardStyles.usernameRow}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=640&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
          style={videoCardStyles.avatar}
        />
        <Text style={videoCardStyles.username} numberOfLines={1}>{card.username.replace('@', '')}</Text>
      </View>
      <View style={videoCardStyles.thumbnailWrapper}>
        <Image source={card.thumbnail} style={videoCardStyles.thumbnail} resizeMode="cover" />
        {card.episode && (
          <View style={videoCardStyles.episodeBadge}>
            <Text style={videoCardStyles.episodeText}>{card.episode}</Text>
          </View>
        )}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.55)']}
          style={videoCardStyles.thumbnailGradient}
          pointerEvents="none"
        />
        {card.viewCount !== undefined && (
          <BlurView intensity={80} tint="light" style={videoCardStyles.viewCountPill}>
            <View style={videoCardStyles.viewCountPillInner}>
              <EyeIcon width={12} height={12} color="#F04438" />
              <Text style={videoCardStyles.viewCountText}>{card.viewCount}</Text>
            </View>
          </BlurView>
        )}
      </View>
      <Text style={videoCardStyles.title} numberOfLines={2}>{card.title}</Text>
      {card.category && (
        <Text style={videoCardStyles.category} numberOfLines={1}>{card.category}</Text>
      )}
    </TouchableOpacity>
  );
}

const videoCardStyles = StyleSheet.create({
  card: {},
  thumbnailWrapper: {
    width: '100%',
    height: 197,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#E5E5E5',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  episodeBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.45)',
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  episodeText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 9,
    color: '#FFFFFF',
  },
  viewCountPill: {
    position: 'absolute',
    top: 8,
    right: 8,
    borderRadius: 100,
    overflow: 'hidden',
  },
  viewCountPillInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
  },
  viewCountText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#F04438',
  },
  thumbnailGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 60,
  },
  usernameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  avatar: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  username: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#101010',
    flexShrink: 1,
  },
  title: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 12,
    lineHeight: 14,
    color: '#101010',
    marginTop: 7,
  },
  category: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 10,
    lineHeight: 10,
    color: '#E8453C',
    paddingTop: 4,
  },
});

// ─── Main screen ──────────────────────────────────────────────────────────────

type UserHomeProps = {
  onContinue?: () => void;
};

export function UserHome({ onContinue: _onContinue }: UserHomeProps) {
  const [activeCategory, setActiveCategory] = useState('for-you');
  const [showSearch, setShowSearch] = useState(false);

  if (showSearch) {
    return <SearchScreen onCancel={() => setShowSearch(false)} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.screen}>
        {/* ── Top bar ── */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.searchBar} activeOpacity={0.75} onPress={() => setShowSearch(true)}>
            <SearchIcon width={18} height={18} color="#0F0F0F" />
            <Text style={styles.searchPlaceholder}>Search MAINish</Text>
          </TouchableOpacity>
          <View style={styles.topBarIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <SimpleCartIcon width={24} height={24} color="#0F0F0F" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <BellIcon width={24} height={24} color="#0F0F0F" />
              <View style={styles.notificationDot} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Category pills ── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.pillsScroll}
          contentContainerStyle={styles.pillsContent}
        >
          {CATEGORY_PILLS.map((pill) => {
            const isActive = pill.id === activeCategory;
            const iconColor = isActive ? '#E8453C' : '#000000';
            return (
              <TouchableOpacity
                key={pill.id}
                onPress={() => setActiveCategory(pill.id)}
                style={[styles.pill, isActive && styles.pillActive]}
              >
                <pill.Icon width={18} height={18} color={iconColor} />
                <Text style={[styles.pillLabel, isActive && styles.pillLabelActive]}>
                  {pill.label}
                </Text>
                {isActive && <View style={styles.pillUnderline} />}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ── Scrollable body ── */}
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>

          {/* Recommended */}
          <View style={styles.section}>
            <SectionHeader title="Recommended" titleStyle={styles.followingTitle} indicatorColor="#2EB8AB" />
            <View style={{ height: 13 }} />
            <View style={styles.recommendedGrid}>
              <View style={styles.recommendedRow}>
                <VideoCardItem card={RECOMMENDED_CARDS[0]} containerStyle={styles.gridCard} />
                <VideoCardItem card={RECOMMENDED_CARDS[1]} containerStyle={styles.gridCard} />
              </View>
              <View style={styles.recommendedRow}>
                <VideoCardItem card={RECOMMENDED_CARDS[2]} containerStyle={styles.gridCard} />
                <VideoCardItem card={RECOMMENDED_CARDS[3]} containerStyle={styles.gridCard} />
              </View>
            </View>
          </View>

          {/* Top Categories */}
          <View style={styles.section}>
            <SectionHeader title="Top Categories" titleStyle={styles.followingTitle} />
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
            <SectionHeader title="Following" titleStyle={styles.followingTitle} indicatorColor="#2EB8AB" />
            <View style={{ height: 13 }} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cardsRow}
            >
              {FOLLOWING_CARDS.map((card) => (
                <VideoCardItem key={card.id} card={card} containerStyle={styles.carouselCard} />
              ))}
            </ScrollView>
          </View>

          {/* Grow your business banner */}
          <View style={styles.bannerSection}>
            <ImageBackground
              source={{ uri: 'https://images.unsplash.com/photo-1758520388397-bf53b6e11bba?q=80&w=640&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
              style={styles.banner}
              imageStyle={styles.bannerImage}
              resizeMode="cover"
            >
              {/* Base: uniform rgba(0,0,0,0.2) */}
              <LinearGradient
                colors={['rgba(0,0,0,0.2)', 'rgba(0,0,0,0.2)']}
                style={[StyleSheet.absoluteFill, styles.bannerGradient]}
                pointerEvents="none"
              />
              {/* Top: 279.11deg — transparent (right) → black (left) */}
              <LinearGradient
                colors={['rgba(0,0,0,0)', '#000000']}
                start={{ x: 0.99, y: 0.59 }}
                end={{ x: 0.01, y: 0.41 }}
                style={[StyleSheet.absoluteFill, styles.bannerGradient]}
                pointerEvents="none"
              />
              <View style={styles.bannerOverlay}>
                <Text style={styles.bannerEyebrow}>Grow your business</Text>
                <Text style={styles.bannerTitle}>Start Selling</Text>
                <TouchableOpacity style={styles.bannerButton} activeOpacity={0.85}>
                  <Text style={styles.bannerButtonText}>Get Started</Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </View>

          <View style={{ height: 24 }} />
        </ScrollView>

        <UserHomeNavBar activeTab="home" />
      </View>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  screen: {
    flex: 1,
  },

  // Top bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#F2F4F7',
    height: 48,
    paddingHorizontal: 14,
    gap: 8,
  },
  searchPlaceholder: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#0F0F0F',
  },
  topBarIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#E8453C',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },

  // Category pills
  pillsScroll: {
    flexGrow: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F4F7',
  },
  pillsContent: {
    paddingHorizontal: 16,
    gap: 4,
  },
  pill: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  pillActive: {},
  pillLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 12,
    lineHeight: 14,
    color: '#000000',
  },
  pillLabelActive: {
    color: '#E8453C',
  },
  pillUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#E8453C',
    borderRadius: 2,
  },

  // Scroll body
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 30,
  },
  cardsRow: {
    paddingRight: 16,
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
  carouselCard: {
    width: 148,
    marginRight: 10,
  },
  categoriesRow: {
    paddingRight: 16,
    gap: 14,
  },
  followingTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 18,
    lineHeight: 22,
  },


  // Grow your business banner
  bannerSection: {
    paddingHorizontal: 16,
    marginTop: 30,
  },
  banner: {
    borderRadius: 14,
    overflow: 'hidden',
    height: 143,
  },
  bannerImage: {
    borderRadius: 14,
  },
  bannerGradient: {
    borderRadius: 14,
  },
  bannerOverlay: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 21,
  },
  bannerEyebrow: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#FFFFFF',
  },
  bannerTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 28,
    lineHeight: 30,
    color: '#FFFFFF',
  },
  bannerButton: {
    alignSelf: 'flex-start',
    marginTop: 14,
    backgroundColor: '#E8453C',
    borderRadius: 100,
    width: 108,
    height: 37,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerButtonText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 22,
    color: '#FFFFFF',
  },
});
