import React, { useState } from 'react';
import {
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
import Svg, { Path } from 'react-native-svg';

import { OnboardingTextField } from '../components/onboarding/OnboardingTextField';
import { ONBOARDING_FIELD_HEIGHT } from '../components/onboarding/onboardingFieldConstants';
import MastercardIcon from '../../assets/icons/mastercard-card.svg';
import VisaIcon from '../../assets/icons/logos_visa.svg';

type CardBrand = 'visa' | 'mastercard' | null;

function detectCardBrand(digits: string): CardBrand {
  if (!digits) return null;
  if (digits[0] === '4') return 'visa';
  if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) return 'mastercard';
  return null;
}

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

// ── Close icon ────────────────────────────────────────────────────────────────

function CloseIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 6L6 18M6 6L18 18"
        stroke="#101010"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

// ── Card number field (custom — needs leading + trailing icons) ───────────────

function CardNumberField({
  value,
  onChangeText,
  cardBrand,
}: {
  value: string;
  onChangeText: (v: string) => void;
  cardBrand: CardBrand;
}) {
  return (
    <View style={styles.cardFieldWrapper}>
      <Text style={styles.fieldLabel}>Enter card number</Text>
      <View style={styles.cardInputRow}>
        {cardBrand === 'visa' ? (
          <VisaIcon width={37} height={12} />
        ) : (
          <MastercardIcon width={24} height={24} />
        )}
        <TextInput
          style={styles.cardTextInput}
          placeholder="Card number"
          placeholderTextColor="#888888"
          value={value}
          onChangeText={onChangeText}
          keyboardType="number-pad"
          maxLength={19}
        />
      </View>
    </View>
  );
}

// ── Bottom sheet ──────────────────────────────────────────────────────────────

type AddCardBottomSheetProps = {
  visible: boolean;
  onDismiss: () => void;
  onSave: () => void;
};

export function AddCardBottomSheet({ visible, onDismiss, onSave }: AddCardBottomSheetProps) {
  const [cardNumber, setCardNumber] = useState('');
  const [cardBrand, setCardBrand] = useState<CardBrand>(null);
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [country, setCountry] = useState('');
  const [pinCode, setPinCode] = useState('');

  function handleCardNumberChange(raw: string) {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    setCardNumber(formatCardNumber(digits));
    setCardBrand(detectCardBrand(digits));
  }

  function handleExpiryChange(raw: string) {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    if (digits.length <= 2) {
      setExpiry(digits);
    } else {
      setExpiry(digits.slice(0, 2) + '/' + digits.slice(2));
    }
  }

  function handleExpiryKeyPress(key: string) {
    if (key === 'Backspace' && expiry.endsWith('/')) {
      setExpiry(expiry.slice(0, -1));
    }
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onDismiss}>
      <TouchableWithoutFeedback onPress={onDismiss}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.sheet}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Add Card</Text>
            <TouchableOpacity onPress={onDismiss} hitSlop={12}>
              <CloseIcon />
            </TouchableOpacity>
          </View>

          <ScrollView
            contentContainerStyle={styles.body}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Card number */}
            <CardNumberField value={cardNumber} onChangeText={handleCardNumberChange} cardBrand={cardBrand} />

            {/* Expiry + CVV */}
            <View style={styles.row}>
              <View style={styles.rowField}>
                <OnboardingTextField
                  label="Expiry date"
                  inputProps={{
                    placeholder: 'MM/YY',
                    placeholderTextColor: '#888888',
                    value: expiry,
                    onChangeText: handleExpiryChange,
                    onKeyPress: ({ nativeEvent }) => handleExpiryKeyPress(nativeEvent.key),
                    keyboardType: 'number-pad',
                    maxLength: 5,
                  }}
                />
              </View>
              <View style={styles.rowField}>
                <OnboardingTextField
                  label="Security code"
                  inputProps={{
                    placeholder: 'CVV',
                    placeholderTextColor: '#888888',
                    value: cvv,
                    onChangeText: (v) => setCvv(v.replace(/\D/g, '').slice(0, 4)),
                    keyboardType: 'number-pad',
                    maxLength: 4,
                    secureTextEntry: true,
                  }}
                />
              </View>
            </View>

            {/* Country + Pin Code */}
            <View style={styles.row}>
              <View style={styles.rowField}>
                <OnboardingTextField
                  label="Country"
                  inputProps={{
                    placeholder: 'United States',
                    placeholderTextColor: '#888888',
                    value: country,
                    onChangeText: setCountry,
                  }}
                />
              </View>
              <View style={styles.rowField}>
                <OnboardingTextField
                  label="Pin Code"
                  inputProps={{
                    placeholder: '12083',
                    placeholderTextColor: '#888888',
                    value: pinCode,
                    onChangeText: (v) => setPinCode(v.replace(/\D/g, '').slice(0, 10)),
                    keyboardType: 'number-pad',
                    maxLength: 10,
                  }}
                />
              </View>
            </View>
          </ScrollView>

          {/* Save button */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.saveButton} onPress={onSave} activeOpacity={0.85}>
              <Text style={styles.saveButtonText}>Save Payment Method</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  keyboardView: {
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FEECE7',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  headerTitle: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 18,
    lineHeight: 22,
    color: '#101010',
  },
  body: {
    paddingHorizontal: 25,
    paddingTop: 21,
    paddingBottom: 12,
    gap: 21,
  },

  // Card number field
  cardFieldWrapper: {
    gap: 8,
  },
  fieldLabel: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 16,
    color: '#191919',
  },
  cardInputRow: {
    height: ONBOARDING_FIELD_HEIGHT,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F2F4F7',
    backgroundColor: '#F8F8F8',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 7,
  },
  cardTextInput: {
    flex: 1,
    height: '100%',
    paddingVertical: 0,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#181C23',
    ...Platform.select({ android: { textAlignVertical: 'center' } }),
  },

  // Side-by-side row
  row: {
    flexDirection: 'row',
    gap: 21,
  },
  rowField: {
    flex: 1,
  },

  // Footer
  footer: {
    paddingHorizontal: 25,
    paddingVertical: 25,
    backgroundColor: '#FFFFFF',
  },
  saveButton: {
    backgroundColor: '#E8453C',
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
  },
});
