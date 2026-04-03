import { StyleSheet, Text, View } from 'react-native';

type OnboardingPillProps = {
  label: string;
  borderColor?: string;
  backgroundColor?: string;
  textColor?: string;
};

export function OnboardingPill({
  label,
  borderColor = '#27C4BE',
  backgroundColor = '#FFFFFF',
  textColor = '#27C4BE',
}: OnboardingPillProps) {
  return (
    <View style={[styles.pill, { borderColor, backgroundColor }]}>
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
  },
  text: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 11,
  },
});
