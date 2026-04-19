import React from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function GrowYourBusinessBanner() {
  return (
    <View style={styles.bannerSection}>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1758520388397-bf53b6e11bba?q=80&w=640&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
        style={styles.banner}
        imageStyle={styles.bannerImage}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.2)', 'rgba(0,0,0,0.2)']}
          style={[StyleSheet.absoluteFill, styles.bannerGradient]}
          pointerEvents="none"
        />
        <LinearGradient
          colors={['rgba(0,0,0,0)', '#000000']}
          start={{ x: 0.99, y: 0.59 }}
          end={{ x: 0.01, y: 0.41 }}
          style={[StyleSheet.absoluteFill, styles.bannerGradient]}
          pointerEvents="none"
        />
        <View style={styles.bannerOverlay}>
          <Text style={styles.bannerEyebrow}>Grow your business</Text>
          <Text style={styles.bannerTitle}>Start Selling</Text>
          <TouchableOpacity style={styles.bannerButton} activeOpacity={0.85}>
            <Text style={styles.bannerButtonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  bannerSection: {
    paddingHorizontal: 16,
    marginTop: 30,
  },
  banner: {
    borderRadius: 14,
    overflow: 'hidden',
    height: 143,
  },
  bannerImage: {
    borderRadius: 14,
  },
  bannerGradient: {
    borderRadius: 14,
  },
  bannerOverlay: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 21,
  },
  bannerEyebrow: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#FFFFFF',
  },
  bannerTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 28,
    lineHeight: 30,
    color: '#FFFFFF',
  },
  bannerButton: {
    alignSelf: 'flex-start',
    marginTop: 14,
    backgroundColor: '#E8453C',
    borderRadius: 100,
    width: 108,
    height: 37,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerButtonText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 22,
    color: '#FFFFFF',
  },
});
