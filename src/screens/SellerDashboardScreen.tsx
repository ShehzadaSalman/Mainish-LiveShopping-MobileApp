import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { SellerProfileCompletionCard } from './sellerOnboarding/SellerProfileCompletionScreen';
import NotificationIcon from '../../assets/icons/Notification.svg';
import { BottomNavBar } from './sellerDashboard/BottomNavBar';
import { QuickLinksSection } from './sellerDashboard/QuickLinksSection';
import { UpcomingShowSection } from './sellerDashboard/UpcomingShowSection';
import { AnalyticsSection } from './sellerDashboard/AnalyticsSection';
import { YourProductsSection } from './sellerDashboard/YourProductsSection';
import { IntegrationsCard } from './sellerDashboard/IntegrationsCard';
import { StripeSetupModal } from './sellerDashboard/StripeSetupModal';
import { NotificationsScreen } from './NotificationsScreen';
import { AddPaymentMethodScreen } from './AddPaymentMethodScreen';

type SellerDashboardScreenProps = {
  onContinue: () => void;
};

export function SellerDashboardScreen({ onContinue: _onContinue }: SellerDashboardScreenProps) {
  const [stripeModalVisible, setStripeModalVisible] = useState(false);
  const [notificationsVisible, setNotificationsVisible] = useState(false);
  const [addPaymentVisible, setAddPaymentVisible] = useState(false);
  const stripeAdvanceRef = React.useRef<(() => void) | null>(null);

  if (notificationsVisible) {
    return <NotificationsScreen onBack={() => setNotificationsVisible(false)} />;
  }

  if (addPaymentVisible) {
    return <AddPaymentMethodScreen onBack={() => setAddPaymentVisible(false)} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.screen}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View style={styles.headerRow}>
              <View>
                <Text style={styles.headerTitle}>
                  Hello! <Text style={styles.headerTitleBold}>Studio Noir</Text>
                </Text>
                <Text style={styles.headerSubtitle}>Welcome to MAINish Seller Hub</Text>
              </View>
              <TouchableOpacity style={styles.notificationButton} onPress={() => setNotificationsVisible(true)}>
                <NotificationIcon width={20} height={20} />
                <View style={styles.notificationDot} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.contentContainer}>
            <SellerProfileCompletionCard
              onActiveStepPress={(stepId, advance) => {
                if (stepId === 'payment') {
                  stripeAdvanceRef.current = advance;
                  setStripeModalVisible(true);
                }
              }}
            />
            <QuickLinksSection />
            <UpcomingShowSection />
            <AnalyticsSection />
            <YourProductsSection />
            <IntegrationsCard />
            <View style={{ height: 110 }} />
          </View>
        </ScrollView>

        <BottomNavBar activeTab="home" />

        <StripeSetupModal
          visible={stripeModalVisible}
          onAccept={() => {
            stripeAdvanceRef.current?.();
            stripeAdvanceRef.current = null;
            setStripeModalVisible(false);
            setAddPaymentVisible(true);
          }}
          onDismiss={() => setStripeModalVisible(false)}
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
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 25,
    paddingTop: 16,
    paddingBottom: 12,
    height: 182,
    backgroundColor: '#FEECE7',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  notificationButton: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  notificationDot: {
    position: 'absolute',
    top: 6,
    right: 5,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E8453C',
  },
  headerTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 20,
    color: '#101010',
  },
  headerTitleBold: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 20,
    color: '#101010',
  },
  headerSubtitle: {
    marginTop: 4,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 10,
    lineHeight: 14,
    color: '#101010',
  },
  contentContainer: {
    marginTop: -100,
    paddingHorizontal: 25,
    paddingTop: 0,
    gap: 28,
  },
});
