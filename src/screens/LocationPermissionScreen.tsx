import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import PinIcon from '../../assets/icons/pin.svg';
import { OnboardingPrimaryButton } from '../components/onboarding/OnboardingPrimaryButton';

const homeMock2 = require('../../assets/home-mock2.png');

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

type LocationPermissionScreenProps = {
  onBack: () => void;
  onEnable: () => void;
  onSkip: () => void;
};

export function LocationPermissionScreen({
  onBack,
  onEnable,
  onSkip,
}: LocationPermissionScreenProps) {
  const { width, height } = useWindowDimensions();

  const phoneWidth = width * 0.88;
  const phoneHeight = phoneWidth * (17 / 9);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />

      {/* Back button */}
      <SafeAreaView style={styles.backButtonArea} edges={['top']}>
        <Pressable style={styles.backButton} onPress={onBack} hitSlop={12}>
          <BackArrowIcon />
        </Pressable>
      </SafeAreaView>

      {/* Phone mockup */}
      <View style={[styles.upperArea, { height: height * 0.58 }]}>
        <Image
          source={homeMock2}
          style={[styles.phoneImage, { width: phoneWidth, height: phoneHeight }]}
          resizeMode="contain"
        />

        {/* Fade bottom of phone image into white */}
        <LinearGradient
          pointerEvents="none"
          colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.75)', '#FFFFFF']}
          start={{ x: 0.5, y: 0.5 }}
          end={{ x: 0.5, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </View>

      {/* Text content */}
      <View style={styles.content}>
        <Text style={styles.title}>Location Access{'\n'}Needed</Text>
        <Text style={styles.subtitle}>
          Provide your location to ensure orders are sent at the right address,
          see order updates, view local businesses that are LIVE, plus get local
          limited deals and special discounts!
        </Text>
      </View>

      {/* Footer */}
      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <OnboardingPrimaryButton
          label="Enable Location"
          onPress={onEnable}
          icon={<PinIcon width={20} height={20} color="white" />}
        />
        <Pressable onPress={onSkip} hitSlop={12}>
          <Text style={styles.skipText}>Maybe later</Text>
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  backButtonArea: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  backButton: {
    marginTop: 24,
    marginLeft: 24,
    padding: 4,
    alignSelf: 'flex-start',
  },
  upperArea: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    overflow: 'hidden',
  },
  phoneImage: {
    marginTop: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: 'center',
    gap: 14,
  },
  title: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 34,
    lineHeight: 34,
    letterSpacing: -0.68,
    textAlign: 'center',
    color: '#000000',
  },
  subtitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    textAlign: 'center',
    color: '#888888',
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 16,
  },
  skipText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#2EB8AB',
    textAlign: 'center',
  },
});
