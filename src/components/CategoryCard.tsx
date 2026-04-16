import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SvgProps } from 'react-native-svg';

type CategoryCardVariant = 'default' | 'primary';

type CategoryCardProps = {
  label: string;
  Icon: React.ComponentType<SvgProps>;
  variant?: CategoryCardVariant;
  onPress?: () => void;
};

export function CategoryCard({ label, Icon, variant = 'default', onPress }: CategoryCardProps) {
  const isPrimary = variant === 'primary';
  return (
    <TouchableOpacity
      style={[styles.card, isPrimary && styles.cardPrimary]}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Icon width={32} height={32} color="#E8453C" />
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F2F4F7',
    backgroundColor: '#FFFFFF',
    minWidth: 90,
  },
  cardPrimary: {
    width: 116,
    backgroundColor: '#FFF8F6',
    borderColor: '#FFEDE8',
  },
  label: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: '#101010',
    textAlign: 'center',
  },
});
