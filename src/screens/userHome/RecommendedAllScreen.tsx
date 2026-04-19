import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { BackArrowIcon } from '../../components/BackArrowIcon';
import { VideoCardItem, VideoCard } from '../../components/userHome/VideoCardItem';
import { UserHomeNavBar, UserHomeNavItemId } from './UserHomeNavBar';
import { ALL_RECOMMENDED_CARDS } from './userHomeData';

type Props = {
  onBack: () => void;
  onCardPress: () => void;
  onNavTabPress?: (id: UserHomeNavItemId) => void;
};

export function RecommendedAllScreen({ onBack, onCardPress, onNavTabPress }: Props) {
  const pairs: [VideoCard, VideoCard | undefined][] = [];
  for (let i = 0; i < ALL_RECOMMENDED_CARDS.length; i += 2) {
    pairs.push([ALL_RECOMMENDED_CARDS[i], ALL_RECOMMENDED_CARDS[i + 1]]);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.screen}>
        <View style={styles.header}>
          <Pressable onPress={onBack} hitSlop={12} style={styles.backButton}>
            <BackArrowIcon />
          </Pressable>
          <Text style={styles.headerTitle}>Recommended</Text>
        </View>

        <FlatList
          style={styles.list}
          data={pairs}
          keyExtractor={(_, i) => String(i)}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item: [left, right] }) => (
            <View style={styles.row}>
              <VideoCardItem card={left} containerStyle={styles.gridCard} onPress={onCardPress} />
              {right ? (
                <VideoCardItem card={right} containerStyle={styles.gridCard} onPress={onCardPress} />
              ) : (
                <View style={styles.gridCard} />
              )}
            </View>
          )}
          ItemSeparatorComponent={() => <View style={styles.rowSeparator} />}
        />

        <UserHomeNavBar activeTab="home" onTabPress={onNavTabPress} />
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 18,
    lineHeight: 22,
    color: '#101010',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  list: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  rowSeparator: {
    height: 12,
  },
  gridCard: {
    flex: 1,
  },
});
