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

type LoginScreenProps = {
  onBack: () => void;
  onContinue: (identifier: string) => void;
  onCreateAccount: () => void;
};

export function LoginScreen({ onBack, onContinue, onCreateAccount }: LoginScreenProps) {
  const [identifier, setIdentifier] = useState('');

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
          <Text style={styles.title}>Welcome Back to{'\n'}MAINish</Text>
          <Text style={styles.subtitle}>
            New user?{' '}
            <Text style={styles.createAccountLink} onPress={onCreateAccount}>
              Create Account
            </Text>
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.fieldWrap}>
            <OnboardingTextField
              label="Email/Phone Number"
              inputProps={{
                placeholder: 'Enter email or phone number',
                placeholderTextColor: '#ADADAD',
                value: identifier,
                onChangeText: setIdentifier,
                keyboardType: 'email-address',
                autoCapitalize: 'none',
                autoCorrect: false,
              }}
            />
            <Text style={styles.fieldHelper}>A verification code will be sent</Text>
          </View>

          <OnboardingPrimaryButton
            label="Continue"
            onPress={() => onContinue(identifier)}
            disabled={identifier.trim().length === 0}
          />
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
    marginTop: 8,
    alignSelf: 'flex-start',
    padding: 4,
  },
  header: {
    alignItems: 'center',
    marginTop: 24,
    gap: 12,
  },
  logo: {
    width: 100,
    height: 100,
  },
  title: {
    fontFamily: 'WorkSans_700Bold',
    fontSize: 28,
    color: '#101010',
    textAlign: 'center',
    lineHeight: 36,
  },
  subtitle: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    color: '#6B7280',
  },
  createAccountLink: {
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
    color: '#9CA3AF',
    marginTop: 2,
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
    fontFamily: 'WorkSans_400Regular',
    fontSize: 13,
    color: '#9CA3AF',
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
  },
  socialButtonIcon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialButtonLabel: {
    flex: 1,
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
