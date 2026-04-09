import { useEffect, useRef, useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Path } from 'react-native-svg';
import { OnboardingPrimaryButton } from '../components/onboarding/OnboardingPrimaryButton';

const CODE_LENGTH = 4;
const RESEND_COUNTDOWN = 60;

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

function maskPhone(countryCode: string, phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length >= 6) {
    const area = digits.slice(0, 3);
    return `${countryCode}(${area})***-****`;
  }
  return `${countryCode}${phone}`;
}

type PhoneVerificationScreenProps = {
  phoneCountryCode: string;
  phone: string;
  onBack: () => void;
  onVerify: (code: string) => void;
};

export function PhoneVerificationScreen({
  phoneCountryCode,
  phone,
  onBack,
  onVerify,
}: PhoneVerificationScreenProps) {
  const [code, setCode] = useState('');
  const [countdown, setCountdown] = useState(RESEND_COUNTDOWN);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    // Auto-focus the hidden input on mount
    const timeout = setTimeout(() => inputRef.current?.focus(), 100);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (countdown <= 0) return;
    const id = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(id);
  }, [countdown]);

  const handleResend = () => {
    setCode('');
    setCountdown(RESEND_COUNTDOWN);
  };

  const digits = code.split('');
  const focusedIndex = Math.min(digits.length, CODE_LENGTH - 1);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      {/* Hidden input that drives the OTP boxes */}
      <TextInput
        ref={inputRef}
        value={code}
        onChangeText={(val) => setCode(val.replace(/\D/g, '').slice(0, CODE_LENGTH))}
        keyboardType="number-pad"
        maxLength={CODE_LENGTH}
        style={styles.hiddenInput}
        caretHidden
      />

      <View style={styles.screen}>
        <Pressable style={styles.backButton} onPress={onBack} hitSlop={12}>
          <BackArrowIcon />
        </Pressable>

        <View style={styles.titleBlock}>
          <Text style={styles.title}>Enter phone{'\n'}verification{'\n'}code</Text>
          <Text style={styles.subtitle}>
            A verification code has been sent to{'\n'}
            {maskPhone(phoneCountryCode, phone)}
          </Text>
        </View>

        {/* OTP boxes */}
        <Pressable style={styles.otpRow} onPress={() => inputRef.current?.focus()}>
          {Array.from({ length: CODE_LENGTH }).map((_, i) => {
            const digit = digits[i] ?? '';
            const isFocused = i === focusedIndex && code.length < CODE_LENGTH;
            const isFilled = digit.length > 0;

            return (
              <View
                key={i}
                style={[
                  styles.otpBox,
                  isFilled && !isFocused && styles.otpBoxFilled,
                  isFocused && styles.otpBoxFocused,
                ]}
              >
                <Text style={[styles.otpDigit, isFocused && styles.otpDigitFocused]}>
                  {digit}
                </Text>
              </View>
            );
          })}
        </Pressable>

        {/* Resend row */}
        <View style={styles.resendRow}>
          {countdown > 0 ? (
            <Text style={styles.resendText}>
              Resend code in{' '}
              <Text style={styles.resendTimer}>{countdown} sec</Text>
            </Text>
          ) : (
            <Pressable onPress={handleResend}>
              <Text style={styles.resendLink}>Resend code</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.footer}>
          <OnboardingPrimaryButton
            label="Verify Code"
            onPress={() => onVerify(code)}
            disabled={code.length < CODE_LENGTH}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  hiddenInput: {
    position: 'absolute',
    width: 0,
    height: 0,
    opacity: 0,
  },
  screen: {
    flex: 1,
    paddingHorizontal: 24,
  },
  backButton: {
    marginTop: 24,
    alignSelf: 'flex-start',
    padding: 4,
  },
  titleBlock: {
    marginTop: 32,
    gap: 14,
  },
  title: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 44,
    lineHeight: 48,
    color: '#101010',
  },
  subtitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#888888',
  },
  otpRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 44,
  },
  otpBox: {
    flex: 1,
    aspectRatio: 1,
    maxHeight: 80,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#F2F4F7',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxFilled: {
    borderColor: '#FBBFB9',
  },
  otpBoxFocused: {
    borderColor: '#E8453C',
  },
  otpDigit: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 28,
    color: '#101010',
  },
  otpDigitFocused: {
    color: '#E8453C',
  },
  resendRow: {
    marginTop: 20,
    alignItems: 'center',
  },
  resendText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    color: '#888888',
  },
  resendTimer: {
    fontFamily: 'WorkSans_600SemiBold',
    color: '#2EB8AB',
  },
  resendLink: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 14,
    color: '#2EB8AB',
  },
  footer: {
    position: 'absolute',
    left: 24,
    right: 24,
    bottom: Platform.OS === 'ios' ? 16 : 24,
  },
});
