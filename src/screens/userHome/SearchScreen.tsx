import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

import SearchIcon from '../../../assets/icons/search.svg';
import ArrowUpRightIcon from '../../../assets/icons/arrow-up-right.svg';
import EyeIcon from '../../../assets/icons/eye.svg';
import { UserHomeNavBar } from './UserHomeNavBar';
import { ProductResultCard, ProductResult } from './ProductResultCard';
import { UserResultCard, UserResult } from './UserResultCard';
import { SearchFilterBar } from './SearchFilterBar';
import { SortBottomSheet, SortOption, SHOWS_SORT_OPTIONS, PRODUCTS_SORT_OPTIONS } from './SortBottomSheet';
import { FilterBottomSheet, FilterState, DEFAULT_FILTER_STATE } from './FilterBottomSheet';

// ─── Types ────────────────────────────────────────────────────────────────────

type SearchState = 'idle' | 'loading' | 'results';
type FilterTab = 'Shows' | 'Products' | 'Users';

type RecentUser = {
  id: string;
  username: string;
  followers: number;
  isLive?: boolean;
  liveCount?: number;
};

type VideoCard = {
  id: string;
  username: string;
  title: string;
  thumbnail: ImageSourcePropType;
  viewCount?: number;
  category?: string;
};

// ─── Mock data ────────────────────────────────────────────────────────────────

const INITIAL_RECENT_SEARCHES = ['wallet', 'hotwheels'];

const RECENTLY_VIEWED_USERS: RecentUser[] = [
  { id: '1', username: 'david.watches', followers: 522, isLive: true, liveCount: 211 },
  { id: '2', username: 'david.watches', followers: 522, isLive: false },
];

const CARD_THUMBNAIL = {
  uri: 'https://plus.unsplash.com/premium_photo-1684529266234-8a22e4df729b?q=80&w=687&auto=format&fit=crop',
};

const SEARCH_RESULT_CARDS: VideoCard[] = [
  { id: '1', username: 'jake.peralta', title: '$1 Start Labubu Doll\nClothes | Tons of free stuff', thumbnail: CARD_THUMBNAIL, viewCount: 347, category: 'Sneakers' },
  { id: '2', username: 'thewatchexpert', title: '$1 Start Labubu Doll\nClothes | Tons of free stuff', thumbnail: CARD_THUMBNAIL, viewCount: 212, category: 'Watches' },
  { id: '3', username: 'david.watches', title: 'Watches for $20 flat | Buy 1 get 1 | Casio, Seiko, Citize...', thumbnail: CARD_THUMBNAIL, viewCount: 530, category: 'Watches' },
  { id: '4', username: 'kicks_sneaks', title: 'Watches for $20 flat | Buy 1 get 1 | Casio, Seiko, Citize...', thumbnail: CARD_THUMBNAIL, viewCount: 189, category: 'Watches' },
  { id: '5', username: 'sneaker.vault', title: 'Nike & Jordan Pickups | Starting at $1 | Free Pair Giveaway', thumbnail: CARD_THUMBNAIL, viewCount: 421, category: 'Sneakers' },
  { id: '6', username: 'hotwheels.hub', title: 'Hot Wheels Treasure Hunt | Mystery Cars | Collector Edition', thumbnail: CARD_THUMBNAIL, viewCount: 310, category: 'Collectibles' },
  { id: '7', username: 'luxe.leather', title: 'Designer Wallets & Bags | Auth Guaranteed | $5 Start', thumbnail: CARD_THUMBNAIL, viewCount: 275, category: 'Accessories' },
  { id: '8', username: 'tech.drops', title: 'AirPods & Earbuds Lot | Open Box Deals | Buy 2 Get 1 Free', thumbnail: CARD_THUMBNAIL, viewCount: 638, category: 'Electronics' },
];

const FILTER_TABS: FilterTab[] = ['Shows', 'Products', 'Users'];

const USER_AVATAR = { uri: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=640&auto=format&fit=crop' };

const SEARCH_USER_RESULTS: UserResult[] = [
  { id: 'u1', avatar: USER_AVATAR, username: 'raikamal_' },
  { id: 'u2', avatar: USER_AVATAR, username: 'raikamal_' },
  { id: 'u3', avatar: USER_AVATAR, username: 'raikamal_' },
  { id: 'u4', avatar: USER_AVATAR, username: 'raikamal_' },
  { id: 'u5', avatar: USER_AVATAR, username: 'raikamal_' },
];

const SELLER_AVATAR = { uri: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=640&auto=format&fit=crop' };

const SEARCH_PRODUCT_RESULTS: ProductResult[] = [
  { id: 'p1', thumbnail: CARD_THUMBNAIL, sellerAvatar: SELLER_AVATAR, sellerUsername: 'jake.peralta', title: 'LOTR wallet NEWT', qty: 8, price: 55 },
  { id: 'p2', thumbnail: CARD_THUMBNAIL, sellerAvatar: SELLER_AVATAR, sellerUsername: 'jake.peralta', title: 'LOTR wallet NEWT', qty: 8, price: 55 },
  { id: 'p3', thumbnail: CARD_THUMBNAIL, sellerAvatar: SELLER_AVATAR, sellerUsername: 'jake.peralta', title: 'LOTR wallet NEWT', qty: 8, price: 55 },
  { id: 'p4', thumbnail: CARD_THUMBNAIL, sellerAvatar: SELLER_AVATAR, sellerUsername: 'david.watches', title: 'Slim Leather Card Holder | RFID Blocked', qty: 4, price: 29 },
  { id: 'p5', thumbnail: CARD_THUMBNAIL, sellerAvatar: SELLER_AVATAR, sellerUsername: 'luxe.leather', title: 'Bifold Genuine Leather Wallet | Tan Brown', qty: 12, price: 45 },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SearchPill({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <View style={pillStyles.container}>
      <Text style={pillStyles.label}>{label}</Text>
      <TouchableOpacity onPress={onRemove} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <View style={pillStyles.closeCircle}>
          <Text style={pillStyles.closeText}>✕</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const pillStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F4F7',
    borderRadius: 100,
    paddingVertical: 6,
    paddingLeft: 14,
    paddingRight: 10,
    gap: 6,
  },
  label: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    lineHeight: 20,
    color: '#888888',
  },
  closeCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 9,
    color: '#888888',
    lineHeight: 12,
  },
});

function UserRow({ user }: { user: RecentUser }) {
  return (
    <TouchableOpacity style={userRowStyles.row} activeOpacity={0.7}>
      <View style={userRowStyles.avatar} />
      <View style={userRowStyles.info}>
        <Text style={userRowStyles.username}>{user.username}</Text>
        <View style={userRowStyles.metaRow}>
          {user.isLive && (
            <View style={userRowStyles.liveBadge}>
              <Text style={userRowStyles.liveText}>Live {user.liveCount}</Text>
            </View>
          )}
          <Text style={userRowStyles.followers}>{user.followers} followers</Text>
        </View>
      </View>
      <View style={userRowStyles.arrowContainer}>
        <ArrowUpRightIcon width={20} height={20} color="#667085" />
      </View>
    </TouchableOpacity>
  );
}

const userRowStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, gap: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#D0D5DD', flexShrink: 0 },
  info: { flex: 1, gap: 4 },
  username: { fontFamily: 'WorkSans_500Medium', fontSize: 15, lineHeight: 20, color: '#101828' },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  liveBadge: { backgroundColor: '#E8453C', borderRadius: 100, paddingHorizontal: 8, paddingVertical: 2 },
  liveText: { fontFamily: 'WorkSans_600SemiBold', fontSize: 11, lineHeight: 14, color: '#FFFFFF' },
  followers: { fontFamily: 'WorkSans_400Regular', fontSize: 13, lineHeight: 18, color: '#667085' },
  arrowContainer: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
});

function ResultCard({ card }: { card: VideoCard }) {
  return (
    <TouchableOpacity style={cardStyles.card} activeOpacity={0.85}>
      <View style={cardStyles.usernameRow}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=640&auto=format&fit=crop' }}
          style={cardStyles.avatar}
        />
        <Text style={cardStyles.username} numberOfLines={1}>{card.username}</Text>
      </View>
      <View style={cardStyles.thumbnailWrapper}>
        <Image source={card.thumbnail} style={cardStyles.thumbnail} resizeMode="cover" />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.55)']}
          style={cardStyles.thumbnailGradient}
          pointerEvents="none"
        />
        {card.viewCount !== undefined && (
          <BlurView intensity={80} tint="light" style={cardStyles.viewCountPill}>
            <View style={cardStyles.viewCountPillInner}>
              <EyeIcon width={12} height={12} color="#F04438" />
              <Text style={cardStyles.viewCountText}>{card.viewCount}</Text>
            </View>
          </BlurView>
        )}
      </View>
      <Text style={cardStyles.title} numberOfLines={2}>{card.title}</Text>
      {card.category && (
        <Text style={cardStyles.category} numberOfLines={1}>{card.category}</Text>
      )}
    </TouchableOpacity>
  );
}

const cardStyles = StyleSheet.create({
  card: { flex: 1 },
  usernameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  avatar: { width: 16, height: 16, borderRadius: 8 },
  username: { fontFamily: 'WorkSans_400Regular', fontSize: 12, lineHeight: 16, color: '#101010', flexShrink: 1 },
  thumbnailWrapper: { width: '100%', height: 197, borderRadius: 12, overflow: 'hidden', backgroundColor: '#E5E5E5' },
  thumbnail: { width: '100%', height: '100%' },
  thumbnailGradient: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 60 },
  viewCountPill: { position: 'absolute', top: 8, right: 8, borderRadius: 100, overflow: 'hidden' },
  viewCountPillInner: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, backgroundColor: 'rgba(255,255,255,0.55)' },
  viewCountText: { fontFamily: 'WorkSans_400Regular', fontSize: 12, lineHeight: 16, color: '#F04438' },
  title: { fontFamily: 'WorkSans_500Medium', fontSize: 12, lineHeight: 14, color: '#101010', marginTop: 7 },
  category: { fontFamily: 'WorkSans_600SemiBold', fontSize: 10, lineHeight: 10, color: '#E8453C', paddingTop: 4 },
});

// ─── Main component ───────────────────────────────────────────────────────────

type SearchScreenProps = {
  onCancel: () => void;
};

export function SearchScreen({ onCancel }: SearchScreenProps) {
  const inputRef = useRef<TextInput>(null);
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>(INITIAL_RECENT_SEARCHES);
  const [searchState, setSearchState] = useState<SearchState>('idle');
  const [activeTab, setActiveTab] = useState<FilterTab>('Shows');
  const [sortVisible, setSortVisible] = useState(false);
  const [selectedShowsSort, setSelectedShowsSort] = useState<SortOption>('Recommended');
  const [selectedProductsSort, setSelectedProductsSort] = useState<SortOption>('Recommended');
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<FilterState>(DEFAULT_FILTER_STATE);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-focus on mount
  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 50);
    return () => clearTimeout(timer);
  }, []);

  // Trigger loading → results when query changes
  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (query.trim().length === 0) {
      setSearchState('idle');
      return;
    }

    setSearchState('loading');
    timeoutRef.current = setTimeout(() => {
      setSearchState('results');
    }, 1200);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [query]);

  const removeRecentSearch = (term: string) => {
    setRecentSearches((prev) => prev.filter((s) => s !== term));
  };

  const handleSubmitSearch = () => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s.toLowerCase() !== trimmed.toLowerCase());
      return [trimmed, ...filtered];
    });
  };

  const showNavBar = searchState !== 'results';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar style="dark" />
      <View style={styles.screen}>

        {/* ── Search bar row ── */}
        <View style={styles.topBar}>
          <View style={styles.searchInputContainer}>
            <SearchIcon width={18} height={18} color="#667085" />
            <TextInput
              ref={inputRef}
              style={styles.searchInput}
              placeholder="Search MAINish"
              placeholderTextColor="#667085"
              value={query}
              onChangeText={setQuery}
              returnKeyType="search"
              onSubmitEditing={handleSubmitSearch}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <View style={styles.clearCircle}>
                  <Text style={styles.clearText}>✕</Text>
                </View>
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity onPress={onCancel} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={styles.cancelText}>cancel</Text>
          </TouchableOpacity>
        </View>

        {/* ── Loading ── */}
        {searchState === 'loading' && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0C9C8C" />
          </View>
        )}

        {/* ── Idle: recent searches & users ── */}
        {searchState === 'idle' && (
          <ScrollView
            style={styles.scrollView}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {recentSearches.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Recent Searches</Text>
                <View style={styles.pillsRow}>
                  {recentSearches.map((term) => (
                    <SearchPill key={term} label={term} onRemove={() => removeRecentSearch(term)} />
                  ))}
                </View>
              </View>
            )}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recently Viewed Users</Text>
              <View style={styles.userList}>
                {RECENTLY_VIEWED_USERS.map((user, index) => (
                  <React.Fragment key={user.id}>
                    <UserRow user={user} />
                    {index < RECENTLY_VIEWED_USERS.length - 1 && <View style={styles.separator} />}
                  </React.Fragment>
                ))}
              </View>
            </View>
          </ScrollView>
        )}

        {/* ── Results ── */}
        {searchState === 'results' && (
          <View style={styles.resultsContainer}>

            {/* Filter tabs */}
            <View style={styles.tabsRow}>
              {FILTER_TABS.map((tab) => {
                const isActive = tab === activeTab;
                return (
                  <TouchableOpacity
                    key={tab}
                    style={styles.tab}
                    onPress={() => setActiveTab(tab)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>{tab}</Text>
                    {isActive && <View style={styles.tabUnderline} />}
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Shows tab — 2-column card grid */}
            {activeTab === 'Shows' && (
              <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.cardGridContent}
              >
                <View style={styles.cardGrid}>
                  {SEARCH_RESULT_CARDS.map((_, i) => {
                    if (i % 2 !== 0) return null;
                    const left = SEARCH_RESULT_CARDS[i];
                    const right = SEARCH_RESULT_CARDS[i + 1];
                    return (
                      <View key={left.id} style={styles.cardRow}>
                        <ResultCard card={left} />
                        {right ? <ResultCard card={right} /> : <View style={{ flex: 1 }} />}
                      </View>
                    );
                  })}
                </View>
                <View style={{ height: 16 }} />
              </ScrollView>
            )}

            {/* Products tab — vertical list */}
            {activeTab === 'Products' && (
              <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.productListContent}
              >
                {SEARCH_PRODUCT_RESULTS.map((product, index) => (
                  <React.Fragment key={product.id}>
                    <ProductResultCard product={product} />
                    {index < SEARCH_PRODUCT_RESULTS.length - 1 && (
                      <View style={styles.separator} />
                    )}
                  </React.Fragment>
                ))}
                <View style={{ height: 16 }} />
              </ScrollView>
            )}

            {/* Users tab */}
            {activeTab === 'Users' && (
              <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.productListContent}
              >
                {SEARCH_USER_RESULTS.map((user, index) => (
                  <React.Fragment key={user.id}>
                    <UserResultCard user={user} />
                    {index < SEARCH_USER_RESULTS.length - 1 && (
                      <View style={styles.separator} />
                    )}
                  </React.Fragment>
                ))}
                <View style={{ height: 16 }} />
              </ScrollView>
            )}

            {/* Floating Sort / Filter bar — hidden on Users tab */}
            {activeTab !== 'Users' && (
              <View style={styles.filterBarWrapper}>
                <SearchFilterBar
                  onSortPress={() => setSortVisible(true)}
                  onFilterPress={() => setFilterVisible(true)}
                />
              </View>
            )}
          </View>
        )}

        {showNavBar && <UserHomeNavBar activeTab="home" />}
      </View>

      <SortBottomSheet
        visible={sortVisible}
        options={activeTab === 'Products' ? PRODUCTS_SORT_OPTIONS : SHOWS_SORT_OPTIONS}
        selected={activeTab === 'Products' ? selectedProductsSort : selectedShowsSort}
        onSelect={activeTab === 'Products' ? setSelectedProductsSort : setSelectedShowsSort}
        onClose={() => setSortVisible(false)}
      />
      <FilterBottomSheet
        visible={filterVisible}
        filters={selectedFilters}
        onApply={setSelectedFilters}
        onClose={() => setFilterVisible(false)}
      />
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  screen: { flex: 1 },

  // Search bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F4F7',
  },
  searchInputContainer: {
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
  searchInput: {
    flex: 1,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#0F0F0F',
    paddingVertical: 0,
  },
  clearCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#D0D5DD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: { fontSize: 9, color: '#FFFFFF', lineHeight: 12 },
  cancelText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 15,
    lineHeight: 20,
    color: '#0C9C8C',
  },

  // Loading
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Idle
  scrollView: { flex: 1 },
  section: { paddingHorizontal: 16, marginTop: 24 },
  sectionTitle: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 16,
    lineHeight: 22,
    color: '#101828',
    marginBottom: 14,
  },
  pillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  userList: { marginTop: 4 },
  separator: { height: 1, backgroundColor: '#F2F4F7' },

  // Results
  resultsContainer: { flex: 1 },

  // Tabs
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F2F4F7',
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    position: 'relative',
  },
  tabLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#888888',
  },
  tabLabelActive: {
    color: '#0C9C8C',
    fontFamily: 'WorkSans_600SemiBold',
  },
  tabUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#0C9C8C',
    borderRadius: 2,
  },

  // Card grid
  cardGridContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 97 },
  cardGrid: { gap: 16 },
  cardRow: { flexDirection: 'row', gap: 12 },

  // Floating bar
  floatingBar: {
    height: 97,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: '#E4E7EC',
    overflow: 'hidden',
  },
  floatingBarInner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
    paddingRight: 25,
    paddingBottom: 25,
    paddingLeft: 25,
    gap: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
  },
  floatingBarBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  floatingBarDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#E8453C',
  },
  filterBarWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  productListContent: {
    paddingHorizontal: 16,
    paddingBottom: 97,
  },
  floatingBarLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#101010',
  },
});
