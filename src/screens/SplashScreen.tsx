import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const splashScreen = require('../../assets/splashScreen.png');
const splashLogo = require('../../assets/splashLogo.png');

export function SplashScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.screen}>
        <Image source={splashScreen} style={styles.splashImage} resizeMode="contain" />
        <Image source={splashLogo} style={styles.logo} resizeMode="contain" />

        <LinearGradient
          pointerEvents="none"
          colors={['rgba(242, 70, 13, 0.2)', 'rgba(255, 255, 255, 0.2)']}
          start={{ x: 0.5, y: 1 }}
          end={{ x: 0.5, y: 0 }}
          style={styles.bottomGradient}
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
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashImage: {
    width: '100%',
    height: '100%',
  },
  logo: {
    position: 'absolute',
    width: 126,
    height: 126,
  },
  bottomGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 180,
  },
});
