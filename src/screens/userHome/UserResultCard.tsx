import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// ─── Types ────────────────────────────────────────────────────────────────────

export type UserResult = {
  id: string;
  avatar: ImageSourcePropType;
  username: string;
  isFollowing?: boolean;
};

type UserResultCardProps = {
  user: UserResult;
  onFollowPress?: (user: UserResult) => void;
};

// ─── Component ────────────────────────────────────────────────────────────────

export function UserResultCard({ user, onFollowPress }: UserResultCardProps) {
  return (
    <View style={styles.row}>
      <Image source={user.avatar} style={styles.avatar} />
      <Text style={styles.username} numberOfLines={1}>{user.username}</Text>
      <TouchableOpacity
        style={[styles.followBtn, user.isFollowing && styles.followBtnActive]}
        activeOpacity={0.75}
        onPress={() => onFollowPress?.(user)}
      >
        <Text style={styles.followBtnLabel}>
          {user.isFollowing ? 'Following' : 'Follow'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#D0D5DD',
    flexShrink: 0,
  },
  username: {
    flex: 1,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 15,
    lineHeight: 20,
    color: '#101010',
  },
  followBtn: {
    backgroundColor: '#E8453C',
    borderRadius: 100,
    paddingHorizontal: 20,
    paddingVertical: 10,
    flexShrink: 0,
  },
  followBtnActive: {
    backgroundColor: '#F2F4F7',
  },
  followBtnLabel: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 14,
    lineHeight: 18,
    color: '#FFFFFF',
  },
});
