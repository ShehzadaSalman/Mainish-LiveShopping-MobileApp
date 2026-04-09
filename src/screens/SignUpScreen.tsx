import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import { OnboardingPrimaryButton } from '../components/onboarding/OnboardingPrimaryButton';
import { OnboardingTextField } from '../components/onboarding/OnboardingTextField';
import { AppleIcon, FacebookIcon, GoogleIcon } from '../components/icons/SocialIcons';

const splashLogo = require('../../assets/splashLogo.png');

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

function RedTickIcon() {
  return (
    <Svg width={10} height={8} viewBox="0 0 10 8" fill="none">
      <Path
        d="M0.75 3.58L3.58 6.41L9.25 0.75"
        stroke="#E8453C"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

type CheckboxItemProps = {
  checked: boolean;
  onToggle: () => void;
  children: React.ReactNode;
};

function CheckboxItem({ checked, onToggle, children }: CheckboxItemProps) {
  return (
    <Pressable style={styles.checkboxRow} onPress={onToggle}>
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked && <RedTickIcon />}
      </View>
      <Text style={styles.checkboxText}>{children}</Text>
    </Pressable>
  );
}

type SocialButtonProps = {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
};

function SocialButton({ icon, label, onPress }: SocialButtonProps) {
  return (
    <Pressable style={styles.socialButton} onPress={onPress}>
      <View style={styles.socialButtonIcon}>{icon}</View>
      <Text style={styles.socialButtonLabel}>{label}</Text>
    </Pressable>
  );
}

type SignUpScreenProps = {
  onBack: () => void;
  onContinue: (email: string) => void;
  onLogin: () => void;
};

export function SignUpScreen({ onBack, onContinue, onLogin }: SignUpScreenProps) {
  const [email, setEmail] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToAge, setAgreedToAge] = useState(false);

  const canContinue = email.trim().length > 0 && agreedToTerms && agreedToAge;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable style={styles.backButton} onPress={onBack} hitSlop={12}>
          <BackArrowIcon />
        </Pressable>

        <View style={styles.header}>
          <Image source={splashLogo} style={styles.logo} resizeMode="contain" />
          <Text style={styles.title}>Get Started on{'\n'}MAINish</Text>
          <Text style={styles.subtitle}>
            Existing User?{' '}
            <Text style={styles.loginLink} onPress={onLogin}>
              Login
            </Text>
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.fieldWrap}>
            <OnboardingTextField
              label="Email"
              helperText='Use your primary email to log back in easily'
              inputProps={{
                placeholder: 'example@gmail.com',
                placeholderTextColor: '#888888',
                value: email,
                onChangeText: setEmail,
                keyboardType: 'email-address',
                autoCapitalize: 'none',
                autoCorrect: false,
              }}
            />
          </View>

          <OnboardingPrimaryButton
            label="Continue"
            onPress={() => onContinue(email)}
            disabled={!canContinue}
          />

          <View style={styles.checkboxes}>
            <CheckboxItem
              checked={agreedToTerms}
              onToggle={() => setAgreedToTerms((v) => !v)}
            >
              {'I agree to the '}
              <Text style={styles.bold}>Terms & Conditions</Text>
              {' and the\n'}
              <Text style={styles.bold}>Privacy Policy</Text>
            </CheckboxItem>

            <CheckboxItem
              checked={agreedToAge}
              onToggle={() => setAgreedToAge((v) => !v)}
            >
              {'I certify that i am at least '}
              <Text style={styles.bold}>18yrs</Text>
              {' old to use\n'}
              <Text style={styles.bold}>MAINish</Text>
            </CheckboxItem>
          </View>
        </View>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or continue with</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialButtons}>
          <SocialButton
            icon={<AppleIcon />}
            label="Continue with Apple"
            onPress={() => {}}
          />
          <SocialButton
            icon={<GoogleIcon />}
            label="Continue with Google"
            onPress={() => {}}
          />
          <SocialButton
            icon={<FacebookIcon />}
            label="Continue with Facebook"
            onPress={() => {}}
          />
        </View>
      </ScrollView>

      <LinearGradient
        pointerEvents="none"
        colors={['rgba(242, 70, 13, 0.15)', 'rgba(255, 255, 255, 0)']}
        start={{ x: 0.5, y: 1 }}
        end={{ x: 0.5, y: 0 }}
        style={styles.bottomGradient}
      />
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
    paddingBottom: 120,
  },
  backButton: {
    marginTop: 24,
    alignSelf: 'flex-start',
    padding: 4,
  },
  header: {
    alignItems: 'center',
    marginTop: 24,
    gap: 12,
  },
  logo: {
    width: 120,
    height: 120,
  },
  title: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 28,
    color: '#101010',
    textAlign: 'center',
    lineHeight: 40,
  },
  subtitle: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    color: '#101010',
  },
  loginLink: {
    fontFamily: 'WorkSans_500Medium',
    color: '#2EB8AB',
  },
  form: {
    marginTop: 32,
    gap: 20,
  },
  fieldWrap: {
    gap: 4,
  },
  fieldHelper: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 13,
    color: '#888888',
    marginTop: 2,
  },
  checkboxes: {
    gap: 16,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#E8453C',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
    flexShrink: 0,
  },
  checkboxChecked: {
    backgroundColor: '#FFF5F4',
  },
  checkboxText: {
    flex: 1,
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    color: '#343434',
    lineHeight: 18,
  },
  bold: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 18,
    color: '#101010',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 28,
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    color: '#888888',
  },
  socialButtons: {
    marginTop: 20,
    gap: 12,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    justifyContent: 'center',
    gap: 12,
  },
  socialButtonIcon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialButtonLabel: {
    textAlign: 'center',
    fontFamily: 'WorkSans_500Medium',
    fontSize: 15,
    color: '#101010',
    marginRight: 24,
  },
  bottomGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 120,
  },
});
