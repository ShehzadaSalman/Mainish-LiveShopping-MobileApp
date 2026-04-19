import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import AddToCartIcon from '../../../assets/icons/stream-add-to-cart.svg';
import FireFlameIcon from '../../../assets/icons/fire-flame.svg';

type Props = {
  title: string;
  imageUri: string;
  price: string;
  originalPrice: string;
  discount: string;
  isNowShowing?: boolean;
};

export function StreamProductCard({
  title,
  imageUri,
  price,
  originalPrice,
  discount,
  isNowShowing,
}: Props) {
  return (
    <View style={[styles.card, isNowShowing && styles.cardHighlighted]}>

      {/* Left: image */}
      <View style={styles.imageWrap}>
        <Image source={{ uri: imageUri }} style={styles.image} resizeMode="cover" />
        {isNowShowing && (
          <View style={styles.hotBadge}>
            <FireFlameIcon width={10} height={12} color="#E8453C" />
            <Text style={styles.hotBadgeText}>HOT SALE</Text>
          </View>
        )}
      </View>

      {/* Right: info */}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={3}>{title}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>{price}</Text>
          <Text style={styles.originalPrice}>{originalPrice}</Text>
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{discount}</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.buyButton} activeOpacity={0.8}>
            <Text style={styles.buyButtonText}>Buy Now</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cartButton} activeOpacity={0.8}>
            <AddToCartIcon width={24} height={24} color="#E8453C" />
          </TouchableOpacity>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: 156,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EBEBEB',
    backgroundColor: '#FFFFFF',
    padding: 14,
  },
  cardHighlighted: {
    backgroundColor: '#FFF4F1',
    borderColor: '#FCDACF',
  },

  imageWrap: {
    width: 108,
    height: '100%',
    position: 'relative',
  },
  image: {
    width: 108,
    height: '100%',
    borderRadius: 12,
  },
  hotBadge: {
    position: 'absolute',
    bottom: 8,
    left: 6,
    right: 6,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 8,
    paddingVertical: 5,
    paddingHorizontal: 6,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
  },
  hotBadgeText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 10,
    lineHeight: 14,
    color: '#E8453C',
  },

  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#101010',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  price: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 20,
    color: '#E8453C',
  },
  originalPrice: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 13,
    color: '#888888',
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: '#FFE5E3',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  discountText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 12,
    color: '#E8453C',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  buyButton: {
    width: 89,
    height: 28,
    borderRadius: 16,
    paddingTop: 7,
    paddingBottom: 7,
    paddingLeft: 14,
    paddingRight: 14,
    backgroundColor: '#E8453C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyButtonText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 14,
    lineHeight: 14,
    color: '#FFFFFF',
  },
  cartButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
