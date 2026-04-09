import { Image, Pressable, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';
import Svg, { Path } from 'react-native-svg';

type FavoriteCategoryCardProps = {
  title: string;
  image: ImageSourcePropType;
  selected: boolean;
  onPress: () => void;
};

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 21C12 21 3 15.5 3 9C3 6.23858 5.23858 4 8 4C9.65685 4 11.1096 4.7835 12 6.00491C12.8904 4.7835 14.3431 4 16 4C18.7614 4 21 6.23858 21 9C21 15.5 12 21 12 21Z"
        fill={filled ? '#2EB8AB' : 'none'}
        stroke={filled ? '#2EB8AB' : '#C8CDD6'}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function FavoriteCategoryCard({ title, image, selected, onPress }: FavoriteCategoryCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, selected ? styles.cardSelected : styles.cardDefault]}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ selected }}
    >
      <Image source={image} style={styles.thumbnail} resizeMode="cover" />
      <Text style={[styles.title, selected && styles.titleSelected]} numberOfLines={1}>
        {title}
      </Text>
      <HeartIcon filled={selected} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  cardSelected: {
    borderColor: '#2EB8AB',
  },
  cardDefault: {
    borderColor: '#E4E7EC',
  },
  thumbnail: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  title: {
    flex: 1,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    color: '#6E7784',
  },
  titleSelected: {
    color: '#2EB8AB',
  },
});
