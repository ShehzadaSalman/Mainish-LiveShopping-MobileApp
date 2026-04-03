import { Pressable, StyleSheet, Text, View } from 'react-native';

type OnboardingHeaderProps = {
  canGoBack: boolean;
  onBack: () => void;
  progress: number;
  progressLabel: string;
};

export function OnboardingHeader({
  canGoBack,
  onBack,
  progress,
  progressLabel,
}: OnboardingHeaderProps) {
  return (
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        disabled={!canGoBack}
        onPress={onBack}
        style={[styles.backButton, !canGoBack && styles.backButtonDisabled]}
      >
        <Text style={styles.backIcon}>←</Text>
      </Pressable>

      <View style={styles.progressWrap}>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>{progressLabel}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  backButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
  },
  backButtonDisabled: {
    opacity: 0.35,
  },
  backIcon: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 28,
    color: '#111111',
  },
  progressWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingTop: 14,
  },
  progressTrack: {
    flex: 1,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#D8DEE7',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#2EB8AB',
  },
  progressText: {
    minWidth: 42,
    textAlign: 'right',
    fontFamily: 'WorkSans_500Medium',
    fontSize: 20,
    color: '#2EB8AB',
  },
});
