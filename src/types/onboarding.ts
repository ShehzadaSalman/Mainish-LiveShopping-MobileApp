export type OnboardingScreenProps = {
  canGoBack: boolean;
  onBack: () => void;
  onContinue: () => void;
  progress: number;
  progressLabel: string;
};
