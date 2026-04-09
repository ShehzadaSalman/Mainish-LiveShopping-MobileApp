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

function BellIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none">
      <Path
        d="M15 7C15 5.58551 14.4732 4.22896 13.5355 3.22876C12.5979 2.22857 11.3261 1.66667 10 1.66667C8.67392 1.66667 7.40215 2.22857 6.46447 3.22876C5.52678 4.22896 5 5.58551 5 7C5 13.2222 2.5 15 2.5 15H17.5C17.5 15 15 13.2222 15 7Z"
        stroke="white"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M11.4419 17.5C11.2954 17.7526 11.0851 17.9622 10.8321 18.1079C10.5791 18.2537 10.2922 18.3304 10.0003 18.3304C9.70828 18.3304 9.42142 18.2537 9.1684 18.1079C8.91539 17.9622 8.7051 17.7526 8.55859 17.5"
        stroke="white"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
import { OnboardingPrimaryButton } from '../components/onboarding/OnboardingPrimaryButton';

const homeMock = require('../../assets/home-mock.png');
const notification1 = require('../../assets/notification.png');
const notification2 = require('../../assets/notification2.png');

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

type NotificationPermissionScreenProps = {
  onBack: () => void;
  onEnable: () => void;
  onSkip: () => void;
};

export function NotificationPermissionScreen({
  onBack,
  onEnable,
}: NotificationPermissionScreenProps) {
  const { width, height } = useWindowDimensions();

  // Phone is 90% of screen width, centered
  const phoneWidth = width * 0.90;
  const phoneHeight = phoneWidth * (17 / 9);

  // Notifications span the full screen width (they overflow the phone edges)
  const notifWidth = width - 32;

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />

      {/* Back button */}
      <SafeAreaView style={styles.backButtonArea} edges={['top']}>
        <Pressable style={styles.backButton} onPress={onBack} hitSlop={12}>
          <BackArrowIcon />
        </Pressable>
      </SafeAreaView>

      {/* Upper area: phone + notifications + gradient, all relative to each other */}
      <View style={[styles.upperArea, { height: height * 0.6 }]}>

        {/* Phone mockup — centered, fixed size */}
        <Image
          source={homeMock}
          style={[styles.phoneImage, { width: phoneWidth, height: phoneHeight }]}
          resizeMode="contain"
        />

        {/* Notification 1 */}
        <Image
          source={notification1}
          style={[styles.notifImage, { width: notifWidth * 1.66, top: height * 0.12 }]}
          resizeMode="contain"
        />

        {/* Notification 2 */}
        <Image
          source={notification2}
          style={[styles.notifImage, { width: notifWidth * 1.32, top: height * 0.22 }]}
          resizeMode="contain"
        />

        {/* White gradient fading bottom of phone area */}
        <LinearGradient
          pointerEvents="none"
          colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.7)', '#FFFFFF']}
          start={{ x: 0.5, y: 0.45 }}
          end={{ x: 0.5, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </View>

      {/* Text content */}
      <View style={styles.content}>
        <Text style={styles.title}>
          Get live order{'\n'}updates and{'\n'}exclusive deals
        </Text>
        <Text style={styles.subtitle}>
          Stay in the loop with real-time tracking and never miss a
          limited-time offer from your favorite spots.
        </Text>
      </View>

      {/* Footer */}
      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <OnboardingPrimaryButton label="Enable Notifications" onPress={onEnable} icon={<BellIcon />} />
      </SafeAreaView>

      {/* Bottom pink tint */}
      <LinearGradient
        pointerEvents="none"
        colors={['rgba(242,70,13,0.12)', 'rgba(255,255,255,0)']}
        start={{ x: 0.5, y: 1 }}
        end={{ x: 0.5, y: 0 }}
        style={styles.bottomGradient}
      />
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
  notifImage: {
    position: 'absolute',
    alignSelf: 'center',
    height: undefined,
    aspectRatio: 3.2,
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
  },
  bottomGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 110,
    pointerEvents: 'none',
  },
});
