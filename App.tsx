import { useEffect, useState } from 'react';
import { useFonts } from 'expo-font';
import {
  WorkSans_400Regular,
  WorkSans_500Medium,
  WorkSans_600SemiBold,
  WorkSans_700Bold,
} from '@expo-google-fonts/work-sans';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SellerCategoryScreen } from './src/screens/sellerOnboarding/SellerCategoryScreen';
import { SellerChannelsScreen } from './src/screens/sellerOnboarding/SellerChannelsScreen';
import { SellerLiveStreamHoursScreen } from './src/screens/sellerOnboarding/SellerLiveStreamHoursScreen';
import { SellerMarketplacesScreen } from './src/screens/sellerOnboarding/SellerMarketplacesScreen';
import { SellerOnboardingScreen } from './src/screens/sellerOnboarding/SellerOnboardingScreen';
import { SellerPromotionScreen } from './src/screens/sellerOnboarding/SellerPromotionScreen';
import { SellerReturnAddressScreen } from './src/screens/sellerOnboarding/SellerReturnAddressScreen';
import { SellerRevenueScreen } from './src/screens/sellerOnboarding/SellerRevenueScreen';
import { SellerStandardsScreen } from './src/screens/sellerOnboarding/SellerStandardsScreen';
import { SellerSubcategoryScreen } from './src/screens/sellerOnboarding/SellerSubcategoryScreen';
import { SellerTeamSizeScreen } from './src/screens/sellerOnboarding/SellerTeamSizeScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { PhoneVerificationScreen } from './src/screens/PhoneVerificationScreen';
import { SignUpScreen } from './src/screens/SignUpScreen';
import { SplashScreen } from './src/screens/SplashScreen';
import { UserDetailsScreen } from './src/screens/UserDetailsScreen';
import { NotificationPermissionScreen } from './src/screens/NotificationPermissionScreen';
import { InterestsScreen } from './src/screens/InterestsScreen';
import { LocationPermissionScreen } from './src/screens/LocationPermissionScreen';
import { SellerFavoriteCategoryScreen } from './src/screens/sellerOnboarding/SellerFavoriteCategoryScreen';
import { UsernameScreen } from './src/screens/UsernameScreen';
import { SellerDashboardScreen } from './src/screens/SellerDashboardScreen';
import { UserHome } from './src/screens/UserHome';
import { AccountSettingsScreen } from './src/screens/AccountSettingsScreen';
import { SellerProfileScreen } from './src/screens/SellerProfileScreen';
import { SellerOnboardingProvider } from './src/context/SellerOnboardingContext';
import { buildSellerOnboardingPayload } from './src/onboarding/sellerOnboardingPayload';
import { createInitialSellerOnboardingState } from './src/onboarding/sellerOnboardingState';
import { validateSellerOnboarding } from './src/onboarding/sellerOnboardingValidation';
import { submitSellerOnboarding } from './src/services/sellerOnboardingService';
import type { OnboardingScreenProps, SellerOnboardingState } from './src/types/onboarding';

const onboardingScreens = [
  SellerOnboardingScreen,
  SellerStandardsScreen,
  SellerCategoryScreen,
  SellerSubcategoryScreen,
  SellerChannelsScreen,
  SellerPromotionScreen,
  SellerMarketplacesScreen,
  SellerRevenueScreen,
  SellerTeamSizeScreen,
  SellerLiveStreamHoursScreen,
  SellerReturnAddressScreen,
] as const satisfies readonly React.ComponentType<OnboardingScreenProps>[];

export default function App() {
  const [fontsLoaded] = useFonts({
    WorkSans_400Regular,
    WorkSans_500Medium,
    WorkSans_600SemiBold,
    WorkSans_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <SellerOnboardingFlow />
    </SafeAreaProvider>
  );
}

function SellerOnboardingFlow() {
  const [showSplash, setShowSplash] = useState(true);
  const [showUserHome, setShowUserHome] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [showAccountSettings, setShowAccountSettings] = useState(false);
  const [showSellerProfile, setShowSellerProfile] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [showPhoneVerification, setShowPhoneVerification] = useState(false);
  const [showUsername, setShowUsername] = useState(false);
  const [showNotificationPermission, setShowNotificationPermission] = useState(false);
  const [showInterests, setShowInterests] = useState(false);
  const [showFavoriteCategory, setShowFavoriteCategory] = useState(false);
  const [showLocationPermission, setShowLocationPermission] = useState(false);
  const [signUpEmail, setSignUpEmail] = useState('');
  const [userPhone, setUserPhone] = useState({ countryCode: '', number: '' });
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [sellerOnboardingState, setSellerOnboardingState] = useState<SellerOnboardingState>(
    () => createInitialSellerOnboardingState()
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  // Username screen is step 0; seller onboarding screens are steps 1–N
  const totalSteps = onboardingScreens.length + 1;
  const usernameProgress = Math.round((1 / totalSteps) * 100);
  const progress = Math.round(((currentStepIndex + 2) / totalSteps) * 100);
  const ActiveScreen = onboardingScreens[currentStepIndex];

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setShowSplash(false);
      setShowUserHome(true);
    }, 1400);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  const handleSubmitOnboarding = async () => {
    const validationResult = validateSellerOnboarding(sellerOnboardingState);

    if (!validationResult.isValid) {
      setSubmitError(validationResult.issues[0]?.message ?? 'Onboarding is incomplete.');
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const payload = buildSellerOnboardingPayload(sellerOnboardingState);
      await submitSellerOnboarding(payload);
    } catch {
      setSubmitError('Unable to submit onboarding right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContinue = () => {
    if (currentStepIndex === totalSteps - 1) {
      void handleSubmitOnboarding();
      return;
    }

    setCurrentStepIndex((currentValue) =>
      Math.min(totalSteps - 1, currentValue + 1)
    );
  };

  if (showSplash) {
    return <SplashScreen />;
  }

  if (showUserHome) {
    return <UserHome />;
  }

  if (showSellerProfile) {
    return (
      <SellerProfileScreen
        onBack={() => { setShowSellerProfile(false); setShowDashboard(true); }}
      />
    );
  }

  if (showAccountSettings) {
    return (
      <AccountSettingsScreen
        onBack={() => { setShowAccountSettings(false); setShowDashboard(true); }}
      />
    );
  }

  if (showDashboard) {
    return (
      <SellerDashboardScreen
        onContinue={() => { setShowDashboard(false); setShowAccountSettings(true); }}
      />
    );
  }

  if (showLogin) {
    return (
      <LoginScreen
        onBack={() => { setShowLogin(false); setShowDashboard(true); }}
        onContinue={() => setShowLogin(false)}
        onCreateAccount={() => { setShowLogin(false); setShowSignUp(true); }}
      />
    );
  }

  if (showSignUp) {
    return (
      <SignUpScreen
        onBack={() => { setShowSignUp(false); setShowLogin(true); }}
        onContinue={(email) => { setSignUpEmail(email); setShowSignUp(false); setShowUserDetails(true); }}
        onLogin={() => { setShowSignUp(false); setShowLogin(true); }}
      />
    );
  }

  if (showPhoneVerification) {
    return (
      <PhoneVerificationScreen
        phoneCountryCode={userPhone.countryCode}
        phone={userPhone.number}
        onBack={() => { setShowPhoneVerification(false); setShowUserDetails(true); }}
        onVerify={() => { setShowPhoneVerification(false); setShowUsername(true); }}
      />
    );
  }

  if (showUsername) {
    return (
      <UsernameScreen
        progress={usernameProgress}
        onBack={() => { setShowUsername(false); setShowPhoneVerification(true); }}
        onContinue={(_username, joinAsSeller) => {
          setShowUsername(false);
          setShowNotificationPermission(true);
          if (joinAsSeller) {
            setCurrentStepIndex(0);
          }
        }}
      />
    );
  }

  if (showNotificationPermission) {
    return (
      <NotificationPermissionScreen
        onBack={() => { setShowNotificationPermission(false); setShowUsername(true); }}
        onEnable={() => { setShowNotificationPermission(false); setShowInterests(true); }}
        onSkip={() => { setShowNotificationPermission(false); setShowInterests(true); }}
      />
    );
  }

  if (showInterests) {
    return (
      <InterestsScreen
        progress={40}
        onBack={() => { setShowInterests(false); setShowNotificationPermission(true); }}
        onContinue={() => { setShowInterests(false); setShowFavoriteCategory(true); }}
      />
    );
  }

  if (showFavoriteCategory) {
    return (
      <SellerFavoriteCategoryScreen
        canGoBack
        progress={50}
        progressLabel="50%"
        onBack={() => { setShowFavoriteCategory(false); setShowInterests(true); }}
        onContinue={() => { setShowFavoriteCategory(false); setShowLocationPermission(true); }}
      />
    );
  }

  if (showLocationPermission) {
    return (
      <LocationPermissionScreen
        onBack={() => { setShowLocationPermission(false); setShowFavoriteCategory(true); }}
        onEnable={() => setShowLocationPermission(false)}
        onSkip={() => setShowLocationPermission(false)}
      />
    );
  }

  if (showUserDetails) {
    return (
      <UserDetailsScreen
        initialEmail={signUpEmail}
        onBack={() => { setShowUserDetails(false); setShowSignUp(true); }}
        onContinue={(details) => {
          setUserPhone({ countryCode: details.phoneCountryCode, number: details.phone });
          setShowUserDetails(false);
          setShowPhoneVerification(true);
        }}
      />
    );
  }

  return (
    <SellerOnboardingProvider
      sellerOnboardingState={sellerOnboardingState}
      setSellerOnboardingState={setSellerOnboardingState}
      isSubmitting={isSubmitting}
      submitError={submitError}
      clearSubmitError={() => setSubmitError(null)}
    >
      <ActiveScreen
        canGoBack
        onBack={() => {
          if (currentStepIndex === 0) {
            setShowUsername(true);
          } else {
            setCurrentStepIndex((currentValue) => currentValue - 1);
          }
        }}
        onContinue={handleContinue}
        progress={progress}
        progressLabel={`${progress}%`}
      />
    </SellerOnboardingProvider>
  );
}
