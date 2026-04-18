import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// ─── Types ────────────────────────────────────────────────────────────────────

export type ProductResult = {
  id: string;
  thumbnail: ImageSourcePropType;
  sellerAvatar: ImageSourcePropType;
  sellerUsername: string;
  title: string;
  qty: number;
  price: number;
};

type ProductResultCardProps = {
  product: ProductResult;
  onPress?: (product: ProductResult) => void;
};

// ─── Component ────────────────────────────────────────────────────────────────

export function ProductResultCard({ product, onPress }: ProductResultCardProps) {
  return (
    <TouchableOpacity
      style={styles.row}
      activeOpacity={0.7}
      onPress={() => onPress?.(product)}
    >
      {/* Thumbnail */}
      <Image source={product.thumbnail} style={styles.thumbnail} resizeMode="cover" />

      {/* Info */}
      <View style={styles.info}>
        {/* Seller row */}
        <View style={styles.sellerRow}>
          <Image source={product.sellerAvatar} style={styles.sellerAvatar} />
          <Text style={styles.sellerUsername} numberOfLines={1}>
            {product.sellerUsername}
          </Text>
        </View>

        {/* Product details */}
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
        <Text style={styles.qty}>QTY: {String(product.qty).padStart(2, '0')}</Text>
        <Text style={styles.price}>${product.price}</Text>
      </View>
    </TouchableOpacity>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 14,
  },
  thumbnail: {
    width: 110,
    height: 110,
    borderRadius: 12,
    backgroundColor: '#D0D5DD',
    flexShrink: 0,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  sellerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  sellerAvatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#D0D5DD',
  },
  sellerUsername: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 13,
    lineHeight: 18,
    color: '#667085',
    flexShrink: 1,
  },
  title: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 15,
    lineHeight: 20,
    color: '#101010',
  },
  qty: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 13,
    lineHeight: 18,
    color: '#667085',
  },
  price: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 20,
    lineHeight: 26,
    color: '#101010',
  },
});
