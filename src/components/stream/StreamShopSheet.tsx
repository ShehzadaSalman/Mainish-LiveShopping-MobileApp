import React from 'react';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { StreamProductCard } from './StreamProductCard';

const PRODUCT_IMAGE = 'https://images.unsplash.com/photo-1629978530604-f1390368e972?q=80&w=671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

const NOW_SHOWING = {
  id: '1',
  title: 'Fruit Energy Gummies: Ultimate Focus & Vitality 60ct',
  imageUri: PRODUCT_IMAGE,
  price: '$4.50',
  originalPrice: '$89.00',
  discount: '-45%',
};

const UP_NEXT = [
  {
    id: '2',
    title: 'Fruit Energy Gummies: Ultimate Focus & Vitality 60ct',
    imageUri: PRODUCT_IMAGE,
    price: '$4.50',
    originalPrice: '$89.00',
    discount: '-45%',
  },
  {
    id: '3',
    title: 'Fruit Energy Gummies: Ultimate Focus & Vitality 60ct',
    imageUri: PRODUCT_IMAGE,
    price: '$4.50',
    originalPrice: '$89.00',
    discount: '-45%',
  },
  {
    id: '4',
    title: 'Fruit Energy Gummies: Ultimate Focus & Vitality 60ct',
    imageUri: PRODUCT_IMAGE,
    price: '$4.50',
    originalPrice: '$89.00',
    discount: '-45%',
  },
  {
    id: '5',
    title: 'Fruit Energy Gummies: Ultimate Focus & Vitality 60ct',
    imageUri: PRODUCT_IMAGE,
    price: '$4.50',
    originalPrice: '$89.00',
    discount: '-45%',
  },
];

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function StreamShopSheet({ visible, onClose }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      animationType="slide"
      transparent
      presentationStyle="overFullScreen"
      statusBarTranslucent={Platform.OS === 'android'}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}>
          <View style={styles.handle} />
          <Text style={styles.sheetTitle}>In This Stream</Text>

          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            <Text style={styles.sectionLabel}>Now Showing</Text>
            <StreamProductCard {...NOW_SHOWING} isNowShowing />

            <Text style={styles.sectionLabelUpNext}>Up Next</Text>
            <View style={styles.upNextList}>
              {UP_NEXT.map((product) => (
                <StreamProductCard key={product.id} {...product} />
              ))}
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(16,16,16,0.45)',
  },
  sheet: {
    height: '78%',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: '#FFFFFF',
    paddingTop: 8,
    shadowColor: '#000000',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -6 },
    elevation: 16,
  },
  handle: {
    alignSelf: 'center',
    width: 46,
    height: 5,
    borderRadius: 999,
    backgroundColor: '#D9D9D9',
    marginBottom: 4,
  },
  sheetTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 18,
    lineHeight: 22,
    color: '#101010',
    textAlign: 'center',
    paddingVertical: 14,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 8,
  },
  sectionLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#101010',
  },
  sectionLabelUpNext: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#101010',
    marginTop: 12,
  },
  upNextList: {
    gap: 8,
  },
});
