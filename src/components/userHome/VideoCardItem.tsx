import React from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

import EyeIcon from '../../../assets/icons/eye.svg';

export type VideoCard = {
  id: string;
  username: string;
  title: string;
  episode?: string;
  thumbnail: ImageSourcePropType;
  viewCount?: number;
  category?: string;
};

type Props = {
  card: VideoCard;
  containerStyle?: ViewStyle;
  onPress?: () => void;
};

export function VideoCardItem({ card, containerStyle, onPress }: Props) {
  return (
    <TouchableOpacity style={[styles.card, containerStyle]} activeOpacity={0.85} onPress={onPress}>
      <View style={styles.usernameRow}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=640&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
          style={styles.avatar}
        />
        <Text style={styles.username} numberOfLines={1}>{card.username.replace('@', '')}</Text>
      </View>

      <View style={styles.thumbnailWrapper}>
        <Image source={card.thumbnail} style={styles.thumbnail} resizeMode="cover" />
        {card.episode && (
          <View style={styles.episodeBadge}>
            <Text style={styles.episodeText}>{card.episode}</Text>
          </View>
        )}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.55)']}
          style={styles.thumbnailGradient}
          pointerEvents="none"
        />
        {card.viewCount !== undefined && (
          <BlurView intensity={80} tint="light" style={styles.viewCountPill}>
            <View style={styles.viewCountPillInner}>
              <EyeIcon width={12} height={12} color="#F04438" />
              <Text style={styles.viewCountText}>{card.viewCount}</Text>
            </View>
          </BlurView>
        )}
      </View>

      <Text style={styles.title} numberOfLines={2}>{card.title}</Text>
      {card.category && (
        <Text style={styles.category} numberOfLines={1}>{card.category}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {},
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
  thumbnailGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 60,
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
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  viewCountText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#F04438',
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
