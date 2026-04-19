import React from 'react';
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ShareIcon from '../../../assets/icons/uil_share.svg';
import MoreIcon from '../../../assets/icons/more.svg';

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function StreamProfileSheet({ visible, onClose }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      animationType="slide"
      transparent
      presentationStyle="overFullScreen"
      statusBarTranslucent={Platform.OS === 'android'}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={[styles.sheet, { paddingBottom: insets.bottom + 24 }]}>
          <View style={styles.handle} />

          {/* Top row: username + actions */}
          <View style={styles.topRow}>
            <Text style={styles.username}>raikamal_</Text>
            <View style={styles.topActions}>
              <TouchableOpacity hitSlop={10} activeOpacity={0.7}>
                <ShareIcon width={22} height={22} color="#101010" />
              </TouchableOpacity>
              <TouchableOpacity hitSlop={10} activeOpacity={0.7}>
                <MoreIcon width={22} height={22} color="#101010" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Avatar + name + stats */}
          <View style={styles.profileRow}>
            <View style={styles.avatar} />
            <View style={styles.profileInfo}>
              <Text style={styles.displayName}>Kamal</Text>
              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>92</Text>
                  <Text style={styles.statLabel}>Likes</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>227</Text>
                  <Text style={styles.statLabel}>Followers</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>190</Text>
                  <Text style={styles.statLabel}>Following</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Bio */}
          <Text style={styles.bio}>Scoopity whoop poop whop</Text>

          {/* Action buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.messageButton} activeOpacity={0.8}>
              <Text style={styles.messageButtonText}>Message</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.followButton} activeOpacity={0.8}>
              <Text style={styles.followButtonText}>Follow</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(16,16,16,0.45)',
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: '#FFFFFF',
    paddingTop: 10,
    paddingHorizontal: 20,
    shadowColor: '#000000',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -6 },
    elevation: 16,
  },
  handle: {
    alignSelf: 'center',
    width: 46,
    height: 5,
    borderRadius: 999,
    backgroundColor: '#D9D9D9',
    marginBottom: 16,
  },

  // Top row
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  username: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 18,
    color: '#101010',
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  // Profile row
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginBottom: 18,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#CCCCCC',
  },
  profileInfo: {
    flex: 1,
    gap: 10,
  },
  displayName: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 28,
    color: '#101010',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 20,
  },
  statItem: {
    alignItems: 'flex-start',
  },
  statNumber: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 20,
    color: '#101010',
  },
  statLabel: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    color: '#888888',
  },

  // Bio
  bio: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 16,
    lineHeight: 22,
    color: '#101010',
    marginBottom: 28,
  },

  // Buttons
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  messageButton: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E8453C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageButtonText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 16,
    color: '#E8453C',
  },
  followButton: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#E8453C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  followButtonText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
});
