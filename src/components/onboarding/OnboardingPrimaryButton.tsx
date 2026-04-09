import { useRef, type ReactNode } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';

type OnboardingPrimaryButtonProps = {
  label: string;
  onPress: () => void;
  backgroundColor?: string;
  disabled?: boolean;
  icon?: ReactNode;
};

export function OnboardingPrimaryButton({
  label,
  onPress,
  backgroundColor = '#F04438',
  disabled = false,
  icon,
}: OnboardingPrimaryButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (toValue: number) => {
    Animated.spring(scale, {
      toValue,
      useNativeDriver: true,
      speed: 24,
      bounciness: 4,
    }).start();
  };

  return (
    <Animated.View style={[styles.buttonWrap, { transform: [{ scale }] }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={onPress}
        onPressIn={() => {
          if (!disabled) {
            animateTo(0.97);
          }
        }}
        onPressOut={() => {
          if (!disabled) {
            animateTo(1);
          }
        }}
        style={[
          styles.button,
          { backgroundColor },
          disabled && styles.buttonDisabled,
        ]}
      >
        <View style={styles.row}>
          <Text style={styles.text}>{label}</Text>
          {icon}
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  buttonWrap: {
    borderRadius: 16,
  },
  button: {
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  } satisfies ViewStyle,
  buttonDisabled: {
    opacity: 0.45,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  text: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 17,
    color: '#FFFFFF',
  },
});
