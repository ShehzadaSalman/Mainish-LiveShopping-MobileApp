import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import GiftIcon from '../../../assets/icons/gift.svg';

type Props = {
  count: number;
};

export function GiveawayBadge({ count }: Props) {
  return (
    <View style={styles.giveawayRow}>
      <View style={styles.giveawayBadge}>
        <GiftIcon width={20} height={20} color="#FFFFFF" />
        <Text style={styles.giveawayTitle}>GIVEAWAY</Text>
        <Text style={styles.giveawayLabel}>Entries</Text>
        <Text style={styles.giveawayCount}>{count}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  giveawayRow: {
    alignItems: 'flex-end',
    paddingRight: 14,
    marginTop: 4,
  },
  giveawayBadge: {
    backgroundColor: 'rgba(0,0,0,0.50)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
    gap: 2,
  },
  giveawayTitle: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 9,
    color: '#FFFFFF',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  giveawayLabel: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 9,
    color: 'rgba(255,255,255,0.75)',
  },
  giveawayCount: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 18,
    color: '#FFFFFF',
    lineHeight: 22,
  },
});
