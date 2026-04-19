import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SvgProps } from 'react-native-svg';

import HomeAltSlimIcon from '../../../assets/icons/home-alt-slim.svg';
import MessageTextIcon from '../../../assets/icons/message-text.svg';
import AddCircleIcon from '../../../assets/icons/add-circle-bottom-menu.svg';
import NavigationUserIcon from '../../../assets/icons/navigation-user.svg';
import VideoNavigationIcon from '../../../assets/icons/video-navigation-icon.svg';

export type UserHomeNavItemId = 'home' | 'chat' | 'sell' | 'profile' | 'for-you';

const NAV_ITEMS: { id: UserHomeNavItemId; label: string; Icon: React.ComponentType<SvgProps> }[] = [
  { id: 'home', label: 'Home', Icon: HomeAltSlimIcon },
  { id: 'chat', label: 'Chat', Icon: MessageTextIcon },
  { id: 'sell', label: 'Sell', Icon: AddCircleIcon },
  { id: 'profile', label: 'Profile', Icon: NavigationUserIcon },
  { id: 'for-you', label: 'For You', Icon: VideoNavigationIcon },
];

type UserHomeNavBarProps = {
  activeTab?: UserHomeNavItemId;
  onTabPress?: (id: UserHomeNavItemId) => void;
};

export function UserHomeNavBar({ activeTab = 'home', onTabPress }: UserHomeNavBarProps) {
  return (
    <View style={styles.container}>
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === activeTab;
        const isPrimary = item.id === 'for-you' || isActive;
        const color = isPrimary ? '#E8453C' : '#888888';
        return (
          <TouchableOpacity
            key={item.id}
            style={styles.navItem}
            onPress={() => onTabPress?.(item.id)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={item.label}
          >
            <View style={[styles.iconCircle, isActive && styles.iconCircleActive]}>
              <item.Icon width={24} height={24} color={color} />
              <Text style={[styles.navLabel, isPrimary && styles.activeNavLabel]}>
                {item.label}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F2F4F7',
    paddingHorizontal: 8,
    paddingTop: 10,
    paddingBottom: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 9,
    lineHeight: 12,
    color: '#888888',
  },
  activeNavLabel: {
    color: '#E8453C',
  },
  iconCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    borderRadius: 99,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  iconCircleActive: {
    backgroundColor: '#EDEDED',
  },
});
