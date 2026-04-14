import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Path, Circle } from 'react-native-svg';
import CalendarIcon from '../../assets/icons/calendar.svg';
import { BackArrowIcon } from '../components/BackArrowIcon';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';

// ── Icons ─────────────────────────────────────────────────────────────────────

function CameraIcon() {
  return (
    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <Path
        d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 3H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z"
        stroke="#FFFFFF"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={12} cy={13} r={4} stroke="#FFFFFF" strokeWidth={1.8} />
    </Svg>
  );
}

function ChevronDownIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 9L12 15L18 9"
        stroke="#888888"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// ── Field components ──────────────────────────────────────────────────────────

function FieldLabel({ label }: { label: string }) {
  return <Text style={styles.fieldLabel}>{label}</Text>;
}

function TextFieldInput({
  placeholder,
  value,
  onChangeText,
  autoCapitalize,
}: {
  placeholder: string;
  value: string;
  onChangeText: (v: string) => void;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
}) {
  return (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor="#BBBBBB"
      value={value}
      onChangeText={onChangeText}
      autoCapitalize={autoCapitalize ?? 'sentences'}
    />
  );
}

// ── Screen ────────────────────────────────────────────────────────────────────

type SellerProfileScreenProps = {
  onBack: () => void;
};

const GENDER_OPTIONS = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];

export function SellerProfileScreen({ onBack }: SellerProfileScreenProps) {
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [dobDate, setDobDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [gender, setGender] = useState('');
  const [bio, setBio] = useState('');
  const [genderOpen, setGenderOpen] = useState(false);

  const dobDisplay = dobDate
    ? dobDate.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' })
    : '';

  function handleDateChange(event: DateTimePickerEvent, date?: Date) {
    if (Platform.OS === 'android') setShowDatePicker(false);
    if (event.type === 'set' && date) setDobDate(date);
  }

  const BIO_MAX = 100;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} hitSlop={12} style={styles.backButton}>
          <BackArrowIcon />
        </Pressable>
        <Text style={styles.headerTitle}>Edit Profile</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Avatar */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatarCircle}>
            <View style={styles.avatarPlaceholder} />
          </View>
          <TouchableOpacity style={styles.cameraButton} activeOpacity={0.8}>
            <CameraIcon />
          </TouchableOpacity>
        </View>

        {/* Personal Information */}
        <Text style={styles.sectionTitle}>Personal Information</Text>

        <View style={styles.form}>
          {/* Full name */}
          <View style={styles.fieldGroup}>
            <FieldLabel label="Full name" />
            <TextFieldInput
              placeholder="Kamal Rai"
              value={fullName}
              onChangeText={setFullName}
              autoCapitalize="words"
            />
          </View>

          {/* Username */}
          <View style={styles.fieldGroup}>
            <FieldLabel label="Username" />
            <TextFieldInput
              placeholder="@honey_bun"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>

          {/* DOB */}
          <View style={styles.fieldGroup}>
            <FieldLabel label="DOB" />
            <TouchableOpacity
              style={styles.inputRow}
              onPress={() => setShowDatePicker(true)}
              activeOpacity={0.8}
            >
              <Text style={[styles.inputText, !dobDisplay && styles.inputPlaceholder]}>
                {dobDisplay || 'MM/DD/YYYY'}
              </Text>
              <View style={styles.inputIcon}>
                <CalendarIcon width={22} height={22} />
              </View>
            </TouchableOpacity>
            {showDatePicker && (
              <DateTimePicker
                value={dobDate ?? new Date(2000, 0, 1)}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                maximumDate={new Date()}
                onChange={handleDateChange}
              />
            )}
          </View>

          {/* Gender */}
          <View style={styles.fieldGroup}>
            <FieldLabel label="Gender" />
            <TouchableOpacity
              style={styles.inputRow}
              onPress={() => setGenderOpen((v) => !v)}
              activeOpacity={0.8}
            >
              <Text style={[styles.inputText, !gender && styles.inputPlaceholder]}>
                {gender || ''}
              </Text>
              <View style={styles.inputIcon}>
                <ChevronDownIcon />
              </View>
            </TouchableOpacity>
            {genderOpen && (
              <View style={styles.dropdown}>
                {GENDER_OPTIONS.map((option) => (
                  <TouchableOpacity
                    key={option}
                    style={styles.dropdownItem}
                    onPress={() => { setGender(option); setGenderOpen(false); }}
                  >
                    <Text style={[styles.dropdownItemText, gender === option && styles.dropdownItemTextSelected]}>
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Bio */}
          <View style={styles.fieldGroup}>
            <FieldLabel label="Bio" />
            <View style={styles.textAreaWrapper}>
              <TextInput
                style={styles.textArea}
                placeholder="@honey_bun"
                placeholderTextColor="#BBBBBB"
                value={bio}
                onChangeText={(v) => setBio(v.slice(0, BIO_MAX))}
                multiline
                textAlignVertical="top"
              />
              <Text style={styles.charCount}>{bio.length}/{BIO_MAX}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom actions */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.discardButton} activeOpacity={0.8} onPress={onBack}>
          <Text style={styles.discardButtonText}>Discard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveButton} activeOpacity={0.85}>
          <Text style={styles.saveButtonText}>Save changes</Text>
        </TouchableOpacity>
      </View>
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
    gap: 14,
    paddingHorizontal: 25,
    paddingTop: 16,
    paddingBottom: 12,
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

  // Scroll
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 25,
    paddingBottom: 24,
    gap: 24,
  },

  // Avatar
  avatarContainer: {
    alignSelf: 'center',
    marginTop: 8,
  },
  avatarCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    overflow: 'hidden',
    backgroundColor: '#C8C8E8',
  },
  avatarPlaceholder: {
    flex: 1,
    backgroundColor: '#9B9EC8',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#101010',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Section
  sectionTitle: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 22,
    lineHeight: 28,
    color: '#101010',
  },

  // Form
  form: {
    gap: 16,
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 18,
    color: '#101010',
  },
  input: {
    height: 48,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontFamily: 'WorkSans_400Regular',
    fontSize: 15,
    lineHeight: 20,
    color: '#101010',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    height: 48,
    paddingHorizontal: 16,
  },
  inputText: {
    flex: 1,
    fontFamily: 'WorkSans_400Regular',
    fontSize: 15,
    lineHeight: 20,
    color: '#101010',
  },
  inputPlaceholder: {
    color: '#BBBBBB',
  },
  inputIcon: {
    paddingLeft: 8,
  },

  // Dropdown
  dropdown: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  dropdownItemText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 15,
    color: '#555555',
  },
  dropdownItemTextSelected: {
    fontFamily: 'WorkSans_600SemiBold',
    color: '#E8453C',
  },

  // Bio
  textAreaWrapper: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  textArea: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 15,
    lineHeight: 22,
    color: '#101010',
    minHeight: 80,
  },
  charCount: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 11,
    color: '#AAAAAA',
    textAlign: 'right',
    marginTop: 4,
  },

  // Footer
  footer: {
    flexDirection: 'row',
    gap: 14,
    paddingHorizontal: 25,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  discardButton: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#E8453C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  discardButtonText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 15,
    color: '#E8453C',
  },
  saveButton: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#E8453C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 15,
    color: '#FFFFFF',
  },
});
