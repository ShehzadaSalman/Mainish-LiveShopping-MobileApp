import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Path } from 'react-native-svg';
import { BackArrowIcon } from '../components/BackArrowIcon';
import { DeleteAccountBottomSheet } from './DeleteAccountBottomSheet';

function TrashIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 6H5H21"
        stroke="#101010"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6L18.1327 19.1425C18.0579 20.1891 17.187 21 16.1378 21H7.86224C6.81296 21 5.94208 20.1891 5.86732 19.1425L5 6H19Z"
        stroke="#101010"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ArrowRightIcon() {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 12H19M19 12L12 5M19 12L12 19"
        stroke="#101010"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// ── Custom checkbox ───────────────────────────────────────────────────────────

function CustomCheckbox({ checked, onToggle }: { checked: boolean; onToggle: () => void }) {
  return (
    <TouchableOpacity onPress={onToggle} activeOpacity={0.8}>
      <View
        style={[
          checkboxStyles.box,
          { backgroundColor: checked ? '#E8453C' : '#FFFFFF', borderColor: checked ? '#E8453C' : '#D9D9D9' },
        ]}
      >
        {checked && (
          <Svg width={12} height={10} viewBox="0 0 12 10" fill="none">
            <Path
              d="M1 5L4.5 8.5L11 1"
              stroke="#FFFFFF"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        )}
      </View>
    </TouchableOpacity>
  );
}

const checkboxStyles = StyleSheet.create({
  box: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

// ── Screen ────────────────────────────────────────────────────────────────────

type AccountSettingsScreenProps = {
  onBack: () => void;
};

export function AccountSettingsScreen({ onBack }: AccountSettingsScreenProps) {
  const [sendDiagnostics, setSendDiagnostics] = useState(true);
  const [deleteSheetVisible, setDeleteSheetVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} hitSlop={12} style={styles.backButton}>
          <BackArrowIcon />
        </Pressable>
        <Text style={styles.headerTitle}>Account</Text>
      </View>
      <View style={styles.divider} />

      <View style={styles.content}>
        {/* Send diagnostics */}
        <View style={styles.section}>
          <Text style={styles.sectionDescription}>
            Send your diagnostics to help us improve the platform and provide you more value.
          </Text>
          <View style={styles.diagnosticsRow}>
            <Text style={styles.diagnosticsLabel}>Send diagnostics</Text>
            <CustomCheckbox
              checked={sendDiagnostics}
              onToggle={() => setSendDiagnostics((v) => !v)}
            />
          </View>
        </View>

        {/* Delete account */}
        <View style={styles.section}>
          <Text style={styles.deleteTitle}>Delete Account</Text>
          <Text style={styles.deleteDescription}>
            We i.e. "MAINish" ("Company"), are committed to protecting the privacy and security of
            your personal information. Your privacy is important to us and maintaining your trust is
            paramount.
          </Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.readMore}>Read More</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.deleteButton} activeOpacity={0.8} onPress={() => setDeleteSheetVisible(true)}>
            <TrashIcon />
            <Text style={styles.deleteButtonText}>Request to delete account</Text>
            <ArrowRightIcon />
          </TouchableOpacity>
        </View>
      </View>
      <DeleteAccountBottomSheet
        visible={deleteSheetVisible}
        onDismiss={() => setDeleteSheetVisible(false)}
      />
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
  content: {
    paddingHorizontal: 25,
    paddingTop: 24,
    gap: 32,
  },
  section: {
    gap: 10,
  },

  // Diagnostics
  sectionDescription: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    lineHeight: 20,
    color: '#888888',
  },
  diagnosticsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  diagnosticsLabel: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 16,
    lineHeight: 20,
    color: '#101010',
  },

  // Delete account
  deleteTitle: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 18,
    lineHeight: 24,
    color: '#101010',
  },
  deleteDescription: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    lineHeight: 20,
    color: '#888888',
  },
  readMore: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 18,
    color: '#E8453C',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    marginTop: 4,
  },
  deleteButtonText: {
    flex: 1,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 15,
    lineHeight: 20,
    color: '#101010',
  },
});
