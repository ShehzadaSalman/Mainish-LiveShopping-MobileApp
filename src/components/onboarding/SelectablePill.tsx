import { Pressable, StyleSheet, Text } from 'react-native';

type SelectablePillProps = {
  label: string;
  selected: boolean;
  onPress?: () => void;
  activeVariant?: 'filled' | 'outlined';
};

export function SelectablePill({
  label,
  selected,
  onPress,
  activeVariant = 'filled',
}: SelectablePillProps) {
  const usesOutlinedActiveState = selected && activeVariant === 'outlined';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      disabled={!onPress}
      onPress={onPress}
      style={[
        styles.pill,
        selected ? styles.pillSelected : styles.pillDefault,
        usesOutlinedActiveState && styles.pillOutlinedSelected,
      ]}
    >
      <Text
        style={[
          styles.text,
          selected ? styles.textSelected : styles.textDefault,
          usesOutlinedActiveState && styles.textOutlinedSelected,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
  },
  pillSelected: {
    backgroundColor: '#2EB8AB',
    borderColor: '#2EB8AB',
  },
  pillDefault: {
    backgroundColor: '#FFFFFF',
    borderColor: '#888888',
  },
  pillOutlinedSelected: {
    backgroundColor: '#FFFFFF',
    borderColor: '#2EB8AB',
  },
  text: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
  },
  textSelected: {
    color: '#FFFFFF',
  },
  textDefault: {
    color: '#888888',
  },
  textOutlinedSelected: {
    color: '#2EB8AB',
  },
});
