import { useEffect, useState } from 'react';
import { useFonts } from 'expo-font';
import {
  WorkSans_400Regular,
  WorkSans_600SemiBold,
  WorkSans_700Bold,
} from '@expo-google-fonts/work-sans';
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
import type { OnboardingScreenProps } from './src/types/onboarding';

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
    WorkSans_600SemiBold,
    WorkSans_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return <SellerOnboardingFlow />;
}

function SellerOnboardingFlow() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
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

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <ActiveScreen
      canGoBack={currentStepIndex > 0}
      onBack={() => {
        setCurrentStepIndex((currentValue) => Math.max(0, currentValue - 1));
      }}
      onContinue={() => {
        setCurrentStepIndex((currentValue) =>
          Math.min(totalSteps - 1, currentValue + 1)
        );
      }}
      progress={progress}
      progressLabel={`${progress}%`}
    />
  );
}
