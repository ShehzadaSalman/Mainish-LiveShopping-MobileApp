import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import CalendarIcon from '../../../assets/icons/calendar.svg';
import EditPencilIcon from '../../../assets/icons/edit-pencil.svg';
import { sharedStyles } from './sharedStyles';

const HOST_AVATAR_1 = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
const HOST_AVATAR_2 = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

export function UpcomingShowSection() {
  return (
    <View style={sharedStyles.section}>
      <Text style={sharedStyles.sectionTitle}>Upcoming Show</Text>
      <View>
        <View style={styles.showImageContainer}>
          <Image source={require('../../../assets/video-img.jpg')} style={styles.showImage} />
          <View style={styles.playButtonWrap}>
            <Svg width={28} height={28} viewBox="0 0 28 28">
              <Path d="M7 4L23 14L7 24V4Z" fill="#E8453C" />
            </Svg>
          </View>
          <View style={styles.showDateBadge}>
            <CalendarIcon width={12} height={12} />
            <Text style={styles.showDateText}>Friday, 6:30PM</Text>
          </View>
          <TouchableOpacity style={styles.editBadge}>
            <EditPencilIcon width={14} height={14} />
            <Text style={styles.editBadgeText}>Edit</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.showDetails}>
          <Text style={styles.showTitle} numberOfLines={2}>
            $1 Start Labubu Doll Clothes | Tons of free stuff
          </Text>
          <View style={styles.showHosts}>
            <View style={styles.hostAvatars}>
              <Image source={{ uri: HOST_AVATAR_1 }} style={styles.hostAvatar} />
              <Image source={{ uri: HOST_AVATAR_2 }} style={[styles.hostAvatar, styles.hostAvatarSecond]} />
            </View>
            <Text style={styles.hostLabel}>Host -</Text>
            <Text style={styles.hostName}> @jacob.and.co</Text>
            <Text style={styles.hostSep}> | </Text>
            <Text style={styles.hostName}>@jacob.and.co</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  showImageContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    height: 192,
    position: 'relative',
  },
  showImage: {
    width: '100%',
    height: '100%',
  },
  playButtonWrap: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -24 }, { translateY: -24 }],
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  showDateBadge: {
    position: 'absolute',
    top: 12,
    left: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  showDateText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#888888',
  },
  editBadge: {
    position: 'absolute',
    top: 10,
    right: 13,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  editBadgeText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 12,
    lineHeight: 15,
    color: '#FFFFFF',
  },
  showDetails: {
    marginTop: 7,
    gap: 3,
  },
  showTitle: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 18,
    lineHeight: 22,
    color: '#101010',
  },
  showHosts: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hostAvatars: {
    flexDirection: 'row',
    marginRight: 7,
  },
  hostAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  hostAvatarSecond: {
    marginLeft: -8,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  hostLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 10,
    lineHeight: 12,
    color: '#888888',
  },
  hostName: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: '#101010',
  },
  hostSep: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 12,
    color: '#E4E7EC',
  },
});
