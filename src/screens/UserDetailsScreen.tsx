import { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Path } from 'react-native-svg';
import { OnboardingPrimaryButton } from '../components/onboarding/OnboardingPrimaryButton';
import { OnboardingTextField } from '../components/onboarding/OnboardingTextField';
import { ONBOARDING_FIELD_HEIGHT } from '../components/onboarding/onboardingFieldConstants';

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

type UserDetailsScreenProps = {
  initialEmail?: string;
  onBack: () => void;
  onContinue: (details: {
    firstName: string;
    lastName: string;
    email: string;
    phoneCountryCode: string;
    phone: string;
  }) => void;
};

export function UserDetailsScreen({ initialEmail = '', onBack, onContinue }: UserDetailsScreenProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState(initialEmail);
  const [countryCode] = useState('+1');
  const [phone, setPhone] = useState('');

  const canContinue =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    email.trim().length > 0 &&
    phone.trim().length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          automaticallyAdjustKeyboardInsets
        >
          <Pressable style={styles.backButton} onPress={onBack} hitSlop={12}>
            <BackArrowIcon />
          </Pressable>

          <View style={styles.titleBlock}>
            <Text style={styles.title}>Provide the{'\n'}following</Text>
            <Text style={styles.subtitle}>
              MAINish uses this information to contact you about orders, refunds and local
              deliveries etc
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.nameRow}>
              <View style={styles.nameField}>
                <OnboardingTextField
                  label="First name"
                  inputProps={{
                    placeholder: 'John',
                    placeholderTextColor: '#ADADAD',
                    value: firstName,
                    onChangeText: setFirstName,
                    autoCapitalize: 'words',
                  }}
                />
              </View>
              <View style={styles.nameField}>
                <OnboardingTextField
                  label="Last name"
                  inputProps={{
                    placeholder: 'Doe',
                    placeholderTextColor: '#ADADAD',
                    value: lastName,
                    onChangeText: setLastName,
                    autoCapitalize: 'words',
                  }}
                />
              </View>
            </View>

            <OnboardingTextField
              label="Email"
              inputProps={{
                placeholder: 'kamal@gmail.com',
                placeholderTextColor: '#ADADAD',
                value: email,
                onChangeText: setEmail,
                keyboardType: 'email-address',
                autoCapitalize: 'none',
                autoCorrect: false,
              }}
            />

            <View style={styles.phoneField}>
              <Text style={styles.phoneLabel}>Phone number</Text>
              <View style={styles.phoneInputRow}>
                <View style={styles.countryCodeBox}>
                  <Text style={styles.countryCodeText}>{countryCode}</Text>
                </View>
                <View style={styles.phoneInputWrap}>
                  <TextInput
                    style={styles.phoneInput}
                    placeholder="Phone"
                    placeholderTextColor="#ADADAD"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                  />
                </View>
              </View>
            </View>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <OnboardingPrimaryButton
            label="Continue"
            onPress={() =>
              onContinue({ firstName, lastName, email, phoneCountryCode: countryCode, phone })
            }
            disabled={!canContinue}
          />
        </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 24,
  },
  backButton: {
    marginTop: 24,
    alignSelf: 'flex-start',
    padding: 4,
  },
  titleBlock: {
    marginTop: 32,
    gap: 12,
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
  form: {
    marginTop: 36,
    gap: 20,
  },
  nameRow: {
    flexDirection: 'row',
    gap: 12,
  },
  nameField: {
    flex: 1,
  },
  phoneField: {
    gap: 8,
  },
  phoneLabel: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 16,
    color: '#343434',
  },
  phoneInputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  countryCodeBox: {
    height: ONBOARDING_FIELD_HEIGHT,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F8F8F8',
    backgroundColor: '#F8F8F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countryCodeText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    color: '#343434',
  },
  phoneInputWrap: {
    flex: 1,
    height: ONBOARDING_FIELD_HEIGHT,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F8F8F8',
    backgroundColor: '#F8F8F8',
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  phoneInput: {
    flex: 1,
    height: '100%',
    paddingVertical: 0,
    fontFamily: 'WorkSans_400Regular',
    fontSize: 16,
    color: '#181C23',
    ...Platform.select({
      android: { textAlignVertical: 'center' },
    }),
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
});
