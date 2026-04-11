import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SvgProps } from 'react-native-svg';

import NavigationUserIcon from '../../../assets/icons/navigation-user.svg';
import ChatBubbleIcon from '../../../assets/icons/chat-bubble.svg';
import InventoryNavIcon from '../../../assets/icons/inventory.svg';
import ChartIcon from '../../../assets/icons/chart.svg';
import HomeAltSlimIcon from '../../../assets/icons/home-alt-slim.svg';

export type NavItemId = 'home' | 'analytics' | 'inventory' | 'messages' | 'profile';

const NAV_ITEMS: { id: NavItemId; label: string; Icon: React.ComponentType<SvgProps> }[] = [
  { id: 'home', label: 'Home', Icon: HomeAltSlimIcon },
  { id: 'analytics', label: 'Analytics', Icon: ChartIcon },
  { id: 'inventory', label: 'Inventory', Icon: InventoryNavIcon },
  { id: 'messages', label: 'Messages', Icon: ChatBubbleIcon },
  { id: 'profile', label: 'Profile', Icon: NavigationUserIcon },
];

type BottomNavBarProps = {
  activeTab?: NavItemId;
};

export function BottomNavBar({ activeTab = 'home' }: BottomNavBarProps) {
  return (
    <View style={styles.container}>
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === activeTab;
        const color = isActive ? '#E8453C' : '#888888';
        return (
          <TouchableOpacity key={item.id} style={styles.navItem}>
            <View style={[styles.iconCircle, isActive && styles.iconCircleActive]}>
              <item.Icon width={24} height={24} color={color} />
              <Text style={[styles.navLabel, isActive && styles.activeNavLabel]}>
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
    fontSize: 10,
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
