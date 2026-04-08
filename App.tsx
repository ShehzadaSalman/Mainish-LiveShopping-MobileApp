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
import { SplashScreen } from './src/screens/SplashScreen';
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
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [sellerOnboardingState, setSellerOnboardingState] = useState<SellerOnboardingState>(
    () => createInitialSellerOnboardingState()
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const totalSteps = onboardingScreens.length;
  const progress = Math.round((currentStepIndex / totalSteps) * 100);
  const ActiveScreen = onboardingScreens[currentStepIndex];

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setShowSplash(false);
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

  return (
    <SellerOnboardingProvider
      sellerOnboardingState={sellerOnboardingState}
      setSellerOnboardingState={setSellerOnboardingState}
      isSubmitting={isSubmitting}
      submitError={submitError}
      clearSubmitError={() => setSubmitError(null)}
    >
      <ActiveScreen
        canGoBack={currentStepIndex > 0}
        onBack={() => {
          setCurrentStepIndex((currentValue) => Math.max(0, currentValue - 1));
        }}
        onContinue={handleContinue}
        progress={progress}
        progressLabel={`${progress}%`}
      />
    </SellerOnboardingProvider>
  );
}
