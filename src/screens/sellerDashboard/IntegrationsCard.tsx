import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import ShopifyLogo from '../../../assets/icons/logos_shopify.svg';
import WixLogo from '../../../assets/icons/wix.svg';
import WooLogo from '../../../assets/icons/woo.svg';

export function IntegrationsCard() {
  return (
    <View style={styles.integrationsCard}>
      <Text style={styles.integrationsTitle}>Integrations</Text>
      <Text style={styles.integrationsSubtitle}>
        Sync your products from your existing stores
      </Text>
      <View style={styles.integrationsRow}>
        <View style={styles.logoStack}>
          <View style={styles.logoCircle}>
            <ShopifyLogo width={20} height={20} />
          </View>
          <View style={[styles.logoCircle, styles.logoOverlap]}>
            <WixLogo width={20} height={20} />
          </View>
          <View style={[styles.logoCircle, styles.logoOverlap]}>
            <WooLogo width={20} height={20} />
          </View>
        </View>
        <TouchableOpacity style={styles.connectBtn}>
          <Text style={styles.connectBtnText}>Connect</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  integrationsCard: {
    backgroundColor: '#FCFCFD',
    borderWidth: 1,
    borderColor: '#F2F4F7',
    borderRadius: 16,
    padding: 14,
    gap: 7,
    shadowColor: '#B0B0B0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 2,
  },
  integrationsTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 24,
    lineHeight: 26,
    color: '#101010',
  },
  integrationsSubtitle: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    lineHeight: 18,
    color: '#101010',
    width: 200,
    paddingBottom: 7,
  },
  integrationsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoStack: {
    flexDirection: 'row',
    paddingLeft: 14,
  },
  logoCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 3,
    padding: 10,
  },
  logoOverlap: {
    marginLeft: -14,
  },
  connectBtn: {
    backgroundColor: '#E8453C',
    borderRadius: 16,
    paddingHorizontal: 21,
    paddingVertical: 7,
  },
  connectBtnText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
  },
});
