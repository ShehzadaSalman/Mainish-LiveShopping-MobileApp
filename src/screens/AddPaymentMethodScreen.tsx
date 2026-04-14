import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AddCardBottomSheet } from './AddCardBottomSheet';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Circle, Path } from 'react-native-svg';
import { BackArrowIcon } from '../components/BackArrowIcon';

function CreditCardIcon({ color }: { color: string }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M22 9V17C22 18.1046 21.1046 19 20 19H4C2.89543 19 2 18.1046 2 17V7C2 5.89543 2.89543 5 4 5H20C21.1046 5 22 5.89543 22 7V9ZM22 9H6"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function PaypalIcon({ color }: { color: string }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18.9998 7C18.9998 7.2 18.9998 7.3 18.9998 7.5C18.8998 9 18.1998 10.3 17.2998 11.2C16.1998 12.3 14.6998 13 12.9998 13H9.89982C9.39982 13 8.99982 13.4 8.89982 13.9L8.09982 19.2C7.99982 19.6 7.79982 19.9 7.39982 20C7.29982 20 7.19982 20 7.09982 20H5.19982C4.59982 20 4.09982 19.5 4.19982 18.8L6.59982 4.5C6.79982 3.1 8.09982 2 9.49982 2H13.9998C16.7998 2 18.9998 4.2 18.9998 7Z"
        stroke={color}
        strokeWidth={1.5}
        strokeMiterlimit={10}
      />
      <Path
        d="M20.9998 11C20.9998 12.4 20.3998 13.6 19.4998 14.5C18.5998 15.4 17.3998 16 15.9998 16H13.8998C13.3998 16 12.9998 16.3 12.8998 16.8L12.1998 21.1C12.0998 21.6 11.6998 21.9 11.1998 21.9H8.19982C7.59982 21.9 7.09982 21.3 7.19982 20.7L7.39982 20C7.79982 19.9 8.09982 19.6 8.09982 19.2L8.89982 13.9C8.99982 13.4 9.39982 13 9.89982 13H12.9998C14.6998 13 16.1998 12.3 17.1998 11.2C18.1998 10.2 18.7998 8.9 18.8998 7.5C20.1998 8.2 20.9998 9.5 20.9998 11Z"
        stroke={color}
        strokeWidth={1.5}
        strokeMiterlimit={10}
      />
    </Svg>
  );
}

// ── Radio button ──────────────────────────────────────────────────────────────

function RadioButton({ selected }: { selected: boolean }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <Circle
        cx={8}
        cy={8}
        r={7}
        stroke={selected ? '#E8453C' : '#888888'}
        strokeWidth={1.5}
      />
      {selected && <Circle cx={8} cy={8} r={4} fill="#E8453C" />}
    </Svg>
  );
}

// ── Payment option ────────────────────────────────────────────────────────────

type PaymentMethod = 'card' | 'paypal';

type PaymentOptionProps = {
  method: PaymentMethod;
  selected: boolean;
  onSelect: () => void;
};

const PAYMENT_OPTIONS: {
  method: PaymentMethod;
  label: string;
  Icon: React.ComponentType<{ color: string }>;
}[] = [
  { method: 'card', label: 'Credit/Debit Card', Icon: CreditCardIcon },
  { method: 'paypal', label: 'Paypal', Icon: PaypalIcon },
];

function PaymentOption({ method, selected, onSelect }: PaymentOptionProps) {
  const option = PAYMENT_OPTIONS.find((o) => o.method === method)!;
  const color = selected ? '#E8453C' : '#888888';

  return (
    <TouchableOpacity
      style={[styles.optionRow, selected ? styles.optionRowSelected : styles.optionRowDefault]}
      onPress={onSelect}
      activeOpacity={0.8}
    >
      <View style={styles.optionLeft}>
        <option.Icon width={24} height={24} color={color} />
        <Text style={[styles.optionLabel, selected && styles.optionLabelSelected]}>
          {option.label}
        </Text>
      </View>
      <RadioButton selected={selected} />
    </TouchableOpacity>
  );
}

// ── Screen ────────────────────────────────────────────────────────────────────

type AddPaymentMethodScreenProps = {
  onBack: () => void;
};

export function AddPaymentMethodScreen({ onBack }: AddPaymentMethodScreenProps) {
  const [selected, setSelected] = useState<PaymentMethod | null>(null);
  const [cardSheetVisible, setCardSheetVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      <Pressable onPress={onBack} hitSlop={12} style={styles.backButton}>
        <BackArrowIcon />
      </Pressable>

      <View style={styles.content}>
        {/* Title block */}
        <View style={styles.titleBlock}>
          <Text style={styles.title}>Add a payment method</Text>
          <Text style={styles.subtitle}>
            This helps prevent fraud, cover fees when applicable, and resolve disputes.
            We won't charge your card without notifying you first.
          </Text>
        </View>

        {/* Payment options */}
        <View style={styles.optionsList}>
          {PAYMENT_OPTIONS.map((option) => (
            <PaymentOption
              key={option.method}
              method={option.method}
              selected={selected === option.method}
              onSelect={() => {
                setSelected(option.method);
                if (option.method === 'card') setCardSheetVisible(true);
              }}
            />
          ))}
        </View>
      </View>

      <AddCardBottomSheet
        visible={cardSheetVisible}
        onDismiss={() => setCardSheetVisible(false)}
        onSave={() => setCardSheetVisible(false)}
      />
    </SafeAreaView>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    marginTop: 24,
    marginLeft: 25,
    padding: 4,
    alignSelf: 'flex-start',
  },
  content: {
    paddingHorizontal: 25,
    paddingTop: 42,
    gap: 42,
  },
  titleBlock: {
    gap: 7,
  },
  title: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 44,
    lineHeight: 48,
    color: '#101010',
  },
  subtitle: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 16,
    lineHeight: 20,
    color: '#888888',
  },
  optionsList: {
    gap: 14,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  optionRowSelected: {
    borderColor: '#E8453C',
  },
  optionRowDefault: {
    borderColor: '#888888',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    flex: 1,
  },
  optionLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#101010',
  },
  optionLabelSelected: {
    color: '#E8453C',
  },
});
