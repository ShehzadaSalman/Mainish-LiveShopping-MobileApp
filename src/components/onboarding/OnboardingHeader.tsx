import { Pressable, StyleSheet, Text, View } from 'react-native';

import BackArrowIcon from '../../../assets/icons/backArrowIcon.svg';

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
        accessibilityLabel="Go back"
        accessibilityHint="Returns to the previous onboarding step"
        disabled={!canGoBack}
        onPress={onBack}
        style={[styles.backButton, !canGoBack && styles.backButtonDisabled]}
        hitSlop={8}
      >
        <BackArrowIcon width={24} height={24} />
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonDisabled: {
    opacity: 0.35,
  },
  progressWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
