import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Path } from 'react-native-svg';
import { SvgProps } from 'react-native-svg';

import SettingsIcon from '../../assets/icons/settings.svg';
import TruckIcon from '../../assets/icons/truck.svg';
import PercentageSquareIcon from '../../assets/icons/percentage-square.svg';
import ShoppingBagIcon from '../../assets/icons/shopping-bag.svg';

// ── Back arrow — matches all other screens ────────────────────────────────────

function BackArrowIcon() {
  return (
    <Svg width={20} height={19} viewBox="0 0 20 19" fill="none">
      <Path
        d="M17.9167 9.25H1.25M1.25 9.25L9.25 1.25M1.25 9.25L9.25 17.25"
        stroke="#0C0C0C"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────

type NotificationItem = {
  id: string;
  Icon: React.ComponentType<SvgProps>;
  messageParts: { text: string; bold?: boolean }[];
  date: string;
};

const NOTIFICATIONS: NotificationItem[] = [
  {
    id: '1',
    Icon: TruckIcon,
    messageParts: [
      { text: 'Your order has been shipped and will be delivered by ' },
      { text: 'tomorrow', bold: true },
    ],
    date: '30 Dec, 2020',
  },
  {
    id: '2',
    Icon: PercentageSquareIcon,
    messageParts: [{ text: 'MAINish flash sale starts in 1hr, start the warm up' }],
    date: '30 Dec, 2020',
  },
  {
    id: '3',
    Icon: ShoppingBagIcon,
    messageParts: [{ text: 'Jake just started a sneaker auction, join fast' }],
    date: '30 Dec, 2020',
  },
];

// ── Notification row ──────────────────────────────────────────────────────────

function NotificationRow({ item }: { item: NotificationItem }) {
  return (
    <View style={styles.row}>
      <View style={styles.iconBadge}>
        <item.Icon width={24} height={24} color="#0C0C0C" />
      </View>
      <View style={styles.rowContent}>
        <Text style={styles.rowMessage}>
          {item.messageParts.map((part, i) => (
            <Text key={i} style={part.bold ? styles.rowMessageBold : undefined}>
              {part.text}
            </Text>
          ))}
        </Text>
        <Text style={styles.rowDate}>{item.date}</Text>
      </View>
    </View>
  );
}

// ── Screen ────────────────────────────────────────────────────────────────────

type NotificationsScreenProps = {
  onBack: () => void;
};

export function NotificationsScreen({ onBack }: NotificationsScreenProps) {
  const hasNotifications = NOTIFICATIONS.length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable onPress={onBack} hitSlop={12} style={styles.backButton}>
            <BackArrowIcon />
          </Pressable>
          <Text style={styles.headerTitle}>Notifications</Text>
        </View>
        <TouchableOpacity hitSlop={12}>
          <SettingsIcon width={28} height={28} />
        </TouchableOpacity>
      </View>

      {hasNotifications ? (
        <ScrollView
          style={styles.list}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          {NOTIFICATIONS.map((item) => (
            <NotificationRow key={item.id} item={item} />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <Image
            source={require('../../assets/empty-notification.png')}
            style={styles.emptyGraphic}
            resizeMode="contain"
          />
          <View style={styles.emptyTextGroup}>
            <Text style={styles.emptyTitle}>Nothing Here!</Text>
            <Text style={styles.emptySubtitle}>
              You don't have any notifications at this time.
            </Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
    paddingHorizontal: 25,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backButton: {
    padding: 4,
    alignSelf: 'flex-start',
  },
  headerTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 20,
    lineHeight: 22,
    color: '#101010',
  },

  // ── Notification list ──
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 25,
    paddingTop: 32,
    paddingBottom: 24,
    gap: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconBadge: {
    width: 53,
    height: 53,
    borderRadius: 999,
    backgroundColor: '#FFF4F1',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  rowContent: {
    flex: 1,
    gap: 3,
  },
  rowMessage: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    lineHeight: 18,
    color: '#0C0C0C',
  },
  rowMessageBold: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 14,
    lineHeight: 18,
    color: '#0C0C0C',
  },
  rowDate: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 10,
    lineHeight: 14,
    color: '#9E9E9E',
  },

  // ── Empty state ──
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 31,
    paddingHorizontal: 26,
    paddingBottom: 60,
  },
  emptyGraphic: {
    width: 237,
    height: 208,
  },
  emptyTextGroup: {
    alignItems: 'center',
    gap: 13,
  },
  emptyTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 24,
    lineHeight: 26,
    color: '#101010',
  },
  emptySubtitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#888888',
    textAlign: 'center',
  },
});
