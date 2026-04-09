import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { Interest } from '../../constants/buyerInterests';

type InterestCardProps = {
  interest: Interest;
  selectedCount: number;
  onPress: () => void;
};

export function InterestCard({ interest, selectedCount, onPress }: InterestCardProps) {
  const isSelected = selectedCount > 0;

  return (
    <Pressable onPress={onPress} style={styles.wrap}>
      <View style={styles.cardBorder}>
      <LinearGradient
        colors={['rgba(46, 184, 171, 0.3)', 'rgba(255, 255, 255, 0.3)']}
        style={styles.card}
        start={{ x: 0.5, y: 1 }}
        end={{ x: 0.5, y: 0 }}
      >
        {/* Selection indicator */}
        <View style={[styles.indicator, isSelected && styles.indicatorSelected]} />

        {/* Category image */}
        <Image
          source={interest.image}
          style={styles.image}
          resizeMode="contain"
        />

        {/* Name + badge */}
        <View style={styles.footer}>
          <Text style={styles.name} numberOfLines={1}>{interest.name}</Text>
          {isSelected ? (
            <View style={styles.selectedBadge}>
              <Text style={styles.selectedBadgeText}>{selectedCount} SELECTED</Text>
            </View>
          ) : (
            <Text style={styles.optionCount}>{interest.optionCount} OPTIONS</Text>
          )}
        </View>
      </LinearGradient>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
  },
  cardBorder: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D5F1EE',
    overflow: 'hidden',
  },
  card: {
    height: 200,
    borderRadius: 16,
    paddingBottom: 14,
    position: 'relative',
  },
  indicator: {
    width: 20,
    height: 20,
    borderRadius: 12,
    backgroundColor: '#CBD5E1',
    margin: 12,
  },
  indicatorSelected: {
    backgroundColor: '#2EB8AB',
  },
  image: {
    position: 'absolute',
    top: 0,
    alignSelf: 'center',
    width: 157,
    height: 157,
    borderRadius: 12,
  },
  footer: {
    position: 'absolute',
    bottom: 14,
    left: 12,
    right: 12,
    gap: 6,
  },
  name: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 16,
    color: '#101010',
  },
  selectedBadge: {
    backgroundColor: '#2EB8AB',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  selectedBadgeText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 10,
    color: '#FFFFFF',
    letterSpacing: 0.6,
  },
  optionCount: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 10,
    color: '#2EB8AB',
    letterSpacing: 0.6,
  },
});
