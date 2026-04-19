import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SvgProps } from 'react-native-svg';

import MoreHorizIcon from '../../../assets/icons/more-horiz.svg';
import ShareIosIcon from '../../../assets/icons/share-ios.svg';
import CameraIcon from '../../../assets/icons/camera.svg';
import ChatBubbleIcon from '../../../assets/icons/chat-bubble-white.svg';
import GiftIcon from '../../../assets/icons/gift.svg';
import ShopIcon from '../../../assets/icons/shop.svg';

type CtaItem = {
  id: string;
  label: string;
  Icon: React.ComponentType<SvgProps>;
  badge?: number;
};

const CTAS: CtaItem[] = [
  { id: 'more',  label: 'More',  Icon: MoreHorizIcon },
  { id: 'share', label: 'Share', Icon: ShareIosIcon },
  { id: 'snap',  label: 'Snap',  Icon: CameraIcon },
  { id: 'pc',    label: 'PC',    Icon: ChatBubbleIcon },
  { id: 'gift',  label: 'Gift',  Icon: GiftIcon },
  { id: 'shop',  label: 'Shop',  Icon: ShopIcon, badge: 5 },
];

type Props = {
  onShopPress: () => void;
};

export function StreamCtasColumn({ onShopPress }: Props) {
  return (
    <View style={styles.ctasColumn}>
      {CTAS.map(({ id, label, Icon, badge }) => (
        <TouchableOpacity
          key={id}
          style={styles.ctaItem}
          activeOpacity={0.75}
          onPress={id === 'shop' ? onShopPress : undefined}
          accessibilityRole="button"
          accessibilityLabel={label}
        >
          <View style={styles.ctaIconWrapper}>
            <Icon width={28} height={28} color="#FFFFFF" />
            {badge !== undefined && (
              <View style={styles.ctaBadge}>
                <Text style={styles.ctaBadgeText}>{badge}</Text>
              </View>
            )}
          </View>
          <Text style={styles.ctaLabel}>{label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  ctasColumn: {
    alignItems: 'center',
    gap: 16,
    paddingBottom: 4,
  },
  ctaItem: {
    alignItems: 'center',
    gap: 4,
  },
  ctaIconWrapper: {
    position: 'relative',
  },
  ctaLabel: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 10,
    color: '#FFFFFF',
  },
  ctaBadge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: '#E8453C',
    borderRadius: 10,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  ctaBadgeText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 9,
    color: '#FFFFFF',
  },
});
