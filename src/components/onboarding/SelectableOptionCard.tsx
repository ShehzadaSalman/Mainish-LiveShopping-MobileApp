import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

type SelectableOptionCardProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  showInputField?: boolean;
  inputProps?: TextInputProps;
};

export function SelectableOptionCard({
  label,
  selected,
  onPress,
  showInputField = false,
  inputProps,
}: SelectableOptionCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.card, selected ? styles.cardSelected : styles.cardDefault]}
    >
      <View style={styles.cardHeader}>
        <Text
          style={[
            styles.cardLabel,
            selected ? styles.cardLabelSelected : styles.cardLabelDefault,
          ]}
        >
          {label}
        </Text>
        <View
          style={[
            styles.radio,
            selected ? styles.radioSelected : styles.radioDefault,
          ]}
        >
          {selected ? <View style={styles.radioDot} /> : null}
        </View>
      </View>

      {showInputField ? (
        <TextInput
          placeholderTextColor="#8F939B"
          style={styles.input}
          {...inputProps}
        />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
  },
  cardSelected: {
    borderColor: '#2EB8AB',
  },
  cardDefault: {
    borderColor: '#888888',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  cardLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
  },
  cardLabelSelected: {
    color: '#2EB8AB',
  },
  cardLabelDefault: {
    color: '#101010',
  },
  radio: {
    width: 16,
    height: 16,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  radioSelected: {
    borderColor: '#2EB8AB',
  },
  radioDefault: {
    borderColor: '#888888',
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: '#2EB8AB',
  },
  input: {
    height: 48,
    marginTop: 14,
    borderRadius: 16,
    paddingHorizontal: 14,
    backgroundColor: '#F9FAFB',
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    color: '#101010',
    borderColor: '#F2F4F7',
    borderWidth: 1,
  },
});
