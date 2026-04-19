import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import SearchIcon from '../../../assets/icons/search.svg';
import BellIcon from '../../../assets/icons/bell.svg';
import SimpleCartIcon from '../../../assets/icons/simple-cart.svg';

type Props = {
  onSearchPress: () => void;
};

export function HomeTopBar({ onSearchPress }: Props) {
  return (
    <View style={styles.topBar}>
      <TouchableOpacity style={styles.searchBar} activeOpacity={0.75} onPress={onSearchPress}>
        <SearchIcon width={18} height={18} color="#0F0F0F" />
        <Text style={styles.searchPlaceholder}>Search MAINish</Text>
      </TouchableOpacity>
      <View style={styles.topBarIcons}>
        <TouchableOpacity style={styles.iconButton} accessibilityRole="button" accessibilityLabel="Cart">
          <SimpleCartIcon width={24} height={24} color="#0F0F0F" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} accessibilityRole="button" accessibilityLabel="Notifications">
          <BellIcon width={24} height={24} color="#0F0F0F" />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
});
