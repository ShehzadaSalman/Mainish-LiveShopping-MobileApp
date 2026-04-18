import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BlurView } from 'expo-blur';
import SortDownIcon from '../../../assets/icons/sort-down.svg';
import FilterIcon from '../../../assets/icons/filter.svg';

// ─── Types ────────────────────────────────────────────────────────────────────

type SearchFilterBarProps = {
  onSortPress?: () => void;
  onFilterPress?: () => void;
};

// ─── Component ────────────────────────────────────────────────────────────────

export function SearchFilterBar({ onSortPress, onFilterPress }: SearchFilterBarProps) {
  return (
    <View style={styles.container}>
      <BlurView intensity={80} tint="light" style={StyleSheet.absoluteFill} />
      <View style={styles.inner}>
        <TouchableOpacity style={styles.btn} activeOpacity={0.7} onPress={onSortPress}>
          <SortDownIcon width={20} height={20} />
          <Text style={styles.label}>Sort</Text>
        </TouchableOpacity>
        <View style={styles.divider} />
        <TouchableOpacity style={styles.btn} activeOpacity={0.7} onPress={onFilterPress}>
          <FilterIcon width={20} height={20} />
          <Text style={styles.label}>Filter</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    height: 77,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
  },
  inner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
    paddingRight: 25,
    paddingBottom: 25,
    paddingLeft: 25,
    gap: 10,
  },
  btn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#E8453C',
  },
  label: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#101010',
  },
});
