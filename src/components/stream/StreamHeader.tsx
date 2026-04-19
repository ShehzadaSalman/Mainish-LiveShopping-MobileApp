import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BlurView } from 'expo-blur';

import PeopleIcon from '../../../assets/icons/people.svg';

type Props = {
  streamerName: string;
  rating: string;
  viewCount: number;
  onProfilePress: () => void;
  onBack: () => void;
};

export function StreamHeader({ streamerName, rating, viewCount, onProfilePress, onBack }: Props) {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.streamerRow} activeOpacity={0.8} onPress={onProfilePress}>
        <View style={styles.avatar} />
        <View style={styles.nameBlock}>
          <Text style={styles.streamerName}>{streamerName}</Text>
          <View style={styles.ratingRow}>
            <Text style={styles.streamerRating}>★ {rating}</Text>
            <TouchableOpacity style={styles.followButton} activeOpacity={0.8}>
              <Text style={styles.followText}>Follow</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>

      <View style={styles.headerRight}>
        <BlurView intensity={60} tint="light" style={styles.viewCountPill}>
          <View style={styles.viewCountInner}>
            <PeopleIcon width={12} height={12} color="#fff" />
            <Text style={styles.viewCountText}>{viewCount}</Text>
          </View>
        </BlurView>
        <TouchableOpacity onPress={onBack} hitSlop={10} style={styles.closeButton} accessibilityRole="button" accessibilityLabel="Close stream">
          <Text style={styles.closeX}>✕</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  streamerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#888888',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  nameBlock: {
    gap: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  streamerName: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 13,
    color: '#FFFFFF',
  },
  streamerRating: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 11,
    color: '#FFFFFF',
  },
  followButton: {
    width: 54,
    height: 22,
    borderRadius: 29,
    backgroundColor: '#E8453C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  followText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 12,
    lineHeight: 12,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  viewCountPill: {
    borderRadius: 100,
    overflow: 'hidden',
  },
  viewCountInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#F04438',
  },
  viewCountText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    color: '#fff',
  },
  closeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.20)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeX: {
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 18,
  },
});
