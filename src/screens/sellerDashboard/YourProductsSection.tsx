import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import EyeIcon from '../../../assets/icons/eye.svg';
import HeartIcon from '../../../assets/icons/heart.svg';
import { sharedStyles } from './sharedStyles';

const PRODUCT_IMAGE = 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1160&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

function ProductCard({ title }: { title: string }) {
  return (
    <View style={styles.productCard}>
      <Image source={{ uri: PRODUCT_IMAGE }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>{title}</Text>
        <View style={styles.productStats}>
          <View style={styles.productStat}>
            <EyeIcon width={14} height={14} />
            <Text style={styles.productStatText}>2.3K</Text>
          </View>
          <View style={styles.productStat}>
            <HeartIcon width={14} height={14} />
            <Text style={styles.productStatText}>8.9K</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const PRODUCTS = ['Modern Light Clothes', 'Modern Light Clothes', 'Modern Light Clothes'];

export function YourProductsSection() {
  return (
    <View style={sharedStyles.section}>
      <View style={sharedStyles.sectionHeader}>
        <Text style={sharedStyles.sectionTitle}>Your Products</Text>
        <TouchableOpacity>
          <Text style={sharedStyles.sectionLink}>Add More</Text>
        </TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.productsScrollContent}>
        {PRODUCTS.map((title, i) => (
          <ProductCard key={i} title={title} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  productsScrollContent: {
    gap: 14,
  },
  productCard: {
    width: 160,
    gap: 7,
  },
  productImage: {
    width: 160,
    height: 160,
    borderRadius: 24,
  },
  productInfo: {
    gap: 7,
  },
  productName: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 14,
    lineHeight: 18,
    color: '#101010',
  },
  productStats: {
    flexDirection: 'row',
    gap: 7,
  },
  productStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  productStatText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#101010',
  },
});
