import React from 'react';
import { StyleSheet, Text, TextStyle, TouchableOpacity, View } from 'react-native';

type Props = {
  title: string;
  onViewAll?: () => void;
  titleStyle?: TextStyle;
  indicatorColor?: string;
};

export function SectionHeader({ title, onViewAll, titleStyle, indicatorColor }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.titleRow}>
        {indicatorColor && (
          <View style={[styles.indicator, { backgroundColor: indicatorColor }]} />
        )}
        <Text style={[styles.title, titleStyle]}>{title}</Text>
      </View>
      <TouchableOpacity onPress={onViewAll}>
        <Text style={styles.viewAll}>View All</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  indicator: {
    width: 16,
    height: 32,
    borderRadius: 4,
    marginRight: 4,
  },
  title: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 15,
    color: '#101010',
  },
  viewAll: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#0C0C0C',
  },
});
