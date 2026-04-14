import React, { useState } from 'react';
import {
  Dimensions,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const SHEET_HEIGHT = Dimensions.get('window').height * 0.72;

// ── Radio button ──────────────────────────────────────────────────────────────

function RadioButton({ selected }: { selected: boolean }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 22 22" fill="none">
      <Circle
        cx={11}
        cy={11}
        r={10}
        stroke={selected ? '#E8453C' : '#AAAAAA'}
        strokeWidth={1.5}
      />
      {selected && <Circle cx={11} cy={11} r={6} fill="#E8453C" />}
    </Svg>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────

const REASONS = [
  'I dont want to use MAINish anymore',
  'I am using a different account',
  'I am worried about my privacy',
  'The app is not working properly',
  'Other',
];

// ── Bottom sheet ──────────────────────────────────────────────────────────────

type DeleteAccountBottomSheetProps = {
  visible: boolean;
  onDismiss: () => void;
};

export function DeleteAccountBottomSheet({ visible, onDismiss }: DeleteAccountBottomSheetProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [otherText, setOtherText] = useState('');

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onDismiss}>
      {/* Full-screen container */}
      <View style={styles.container}>
        {/* Backdrop — tapping dismisses */}
        <TouchableWithoutFeedback onPress={onDismiss}>
          <View style={StyleSheet.absoluteFillObject} pointerEvents="box-only">
            <View style={styles.backdrop} />
          </View>
        </TouchableWithoutFeedback>

        {/* Sheet pinned to bottom */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <View style={styles.sheet}>
            {/* Drag handle */}
            <View style={styles.handle} />

            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.body}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {/* Title block */}
              <View style={styles.titleBlock}>
                <Text style={styles.title}>Delete my account</Text>
                <Text style={styles.subtitle}>Why do you want to delete your account?</Text>
              </View>

              {/* Reason options */}
              <View style={styles.optionsList}>
                {REASONS.map((reason) => {
                  const isSelected = selected === reason;
                  const isOther = reason === 'Other';
                  return (
                    <View key={reason}>
                      <TouchableOpacity
                        style={styles.optionRow}
                        onPress={() => setSelected(reason)}
                        activeOpacity={0.7}
                      >
                        <RadioButton selected={isSelected} />
                        <Text style={[styles.optionLabel, isSelected && isOther && styles.optionLabelSelected]}>
                          {reason}
                        </Text>
                      </TouchableOpacity>
                      <View style={styles.separator} />
                    </View>
                  );
                })}
              </View>

              {/* Other text area */}
              {selected === 'Other' && (
                <TextInput
                  style={styles.textArea}
                  placeholder="Too many emails"
                  placeholderTextColor="#AAAAAA"
                  value={otherText}
                  onChangeText={setOtherText}
                  multiline
                  textAlignVertical="top"
                />
              )}
            </ScrollView>

            {/* Submit button — pinned to bottom */}
            <View style={styles.footer}>
              <TouchableOpacity style={styles.submitButton} activeOpacity={0.85}>
                <Text style={styles.submitButtonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  keyboardView: {
    width: '100%',
  },
  sheet: {
    height: SHEET_HEIGHT,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E0E0E0',
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 4,
  },
  scroll: {
    flex: 1,
  },
  body: {
    paddingHorizontal: 25,
    paddingTop: 24,
    paddingBottom: 12,
    gap: 24,
  },
  footer: {
    paddingHorizontal: 25,
    paddingTop: 12,
    paddingBottom: 28,
    backgroundColor: '#FFFFFF',
  },

  // Title
  titleBlock: {
    alignItems: 'center',
    gap: 6,
  },
  title: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 28,
    lineHeight: 34,
    color: '#E8453C',
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 15,
    lineHeight: 20,
    color: '#888888',
    textAlign: 'center',
  },

  // Options
  optionsList: {
    gap: 0,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 16,
  },
  separator: {
    height: 1,
    backgroundColor: '#F0F0F0',
  },
  optionLabel: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 15,
    lineHeight: 20,
    color: '#555555',
    flex: 1,
  },
  optionLabelSelected: {
    fontFamily: 'WorkSans_600SemiBold',
    color: '#101010',
  },

  // Other text area
  textArea: {
    backgroundColor: '#F5F5F5',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontFamily: 'WorkSans_400Regular',
    fontSize: 15,
    lineHeight: 22,
    color: '#101010',
    minHeight: 110,
  },

  // Submit
  submitButton: {
    backgroundColor: '#E8453C',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 16,
    lineHeight: 20,
    color: '#FFFFFF',
  },
});
