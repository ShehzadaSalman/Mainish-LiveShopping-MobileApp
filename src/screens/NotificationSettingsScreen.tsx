import React, { useState } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { BackArrowIcon } from '../components/BackArrowIcon';

// ── Custom toggle ─────────────────────────────────────────────────────────────

const TRACK_WIDTH = 50;
const TRACK_HEIGHT = 28;
const THUMB_SIZE = 22;
const THUMB_TRAVEL = TRACK_WIDTH - THUMB_SIZE - 6; // 3px padding each side

function CustomToggle({ value, onToggle }: { value: boolean; onToggle: () => void }) {
  const translateX = React.useRef(new Animated.Value(value ? THUMB_TRAVEL : 0)).current;

  React.useEffect(() => {
    Animated.spring(translateX, {
      toValue: value ? THUMB_TRAVEL : 0,
      useNativeDriver: true,
      bounciness: 4,
    }).start();
  }, [value]);

  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onToggle}>
      <View
        style={[
          toggleStyles.track,
          { backgroundColor: value ? '#E8453C' : '#D9D9D9' },
        ]}
      >
        <Animated.View
          style={[toggleStyles.thumb, { transform: [{ translateX }] }]}
        />
      </View>
    </TouchableOpacity>
  );
}

const toggleStyles = StyleSheet.create({
  track: {
    width: TRACK_WIDTH,
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
});

// ── Screen ────────────────────────────────────────────────────────────────────

type NotificationSettingsScreenProps = {
  onBack: () => void;
};

export function NotificationSettingsScreen({ onBack }: NotificationSettingsScreenProps) {
  const [reminders, setReminders] = useState(true);
  const [recommendations, setRecommendations] = useState(true);
  const [newService, setNewService] = useState(true);

  const SETTINGS = [
    { label: 'Reminders', value: reminders, onToggle: () => setReminders((v) => !v) },
    { label: 'Recommendations', value: recommendations, onToggle: () => setRecommendations((v) => !v) },
    { label: 'New service available', value: newService, onToggle: () => setNewService((v) => !v) },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} hitSlop={12} style={styles.backButton}>
          <BackArrowIcon />
        </Pressable>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      <View style={styles.divider} />

      {/* Settings list */}
      <View style={styles.list}>
        {SETTINGS.map((setting) => (
          <View key={setting.label} style={styles.row}>
            <Text style={styles.label}>{setting.label}</Text>
            <CustomToggle value={setting.value} onToggle={setting.onToggle} />
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 25,
    paddingTop: 24,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 20,
    lineHeight: 24,
    color: '#101010',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5E5',
  },
  list: {
    paddingHorizontal: 25,
    paddingTop: 16,
    gap: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  label: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#101010',
  },
});
