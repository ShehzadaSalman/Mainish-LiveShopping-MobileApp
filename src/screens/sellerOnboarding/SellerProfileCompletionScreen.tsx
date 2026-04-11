import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import CircularTickIcon from '../../../assets/icons/circular-tick.svg';
import ArrowRightCircleIcon from '../../../assets/icons/arrow-right-circle.svg';

type StepStatus = 'completed' | 'active' | 'default';

type SetupStep = {
  id: string;
  label: string;
};

const SETUP_STEPS: SetupStep[] = [
  { id: 'payment', label: 'Add Payment Method' },
  { id: 'identity', label: 'Verify Identity' },
  { id: 'store', label: 'Complete Store Profile' },
  { id: 'products', label: 'Add Products' },
];
const CIRCLE_RADIUS = 20;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

function CircularProgress({ percent }: { percent: number }) {
  const strokeDash = (percent / 100) * CIRCLE_CIRCUMFERENCE;
  return (
    <Svg width={52} height={52} viewBox="0 0 52 52">
      <Circle
        cx={26}
        cy={26}
        r={CIRCLE_RADIUS}
        stroke="#F2F4F7"
        strokeWidth={5}
        fill="none"
      />
      <Circle
        cx={26}
        cy={26}
        r={CIRCLE_RADIUS}
        stroke="#E8453C"
        strokeWidth={5}
        fill="none"
        strokeDasharray={`${strokeDash} ${CIRCLE_CIRCUMFERENCE}`}
        strokeLinecap="round"
        rotation={-90}
        origin="26, 26"
      />
    </Svg>
  );
}

function CompletedStep({ label }: { label: string }) {
  return (
    <View style={styles.stepRow}>
      <View style={styles.stepIconWrap}>
        <CircularTickIcon width={22} height={22} />
      </View>
      <View style={styles.completedLabelWrap}>
        <Text style={styles.completedLabel}>{label}</Text>
      </View>
    </View>
  );
}

function ActiveStep({ label, stepNumber }: { label: string; stepNumber: number }) {
  return (
    <View style={styles.stepRow}>
      <View style={styles.activeStepBadge}>
        <Text style={styles.activeStepNumber}>{stepNumber}</Text>
      </View>
      <View style={styles.activeStepRow}>
        <Text style={styles.activeLabel}>{label}</Text>
        <View style={styles.activeStepArrow}>
          <ArrowRightCircleIcon width={28} height={28} />
        </View>
      </View>
    </View>
  );
}

function DefaultStep({ label }: { label: string }) {
  return (
    <View style={styles.stepRow}>
      <View style={styles.upcomingDot} />
      <View style={styles.upcomingLabelWrap}>
        <Text style={styles.upcomingLabel}>{label}</Text>
      </View>
    </View>
  );
}

type SellerProfileCompletionCardProps = {
  onActiveStepPress?: (stepId: string, advance: () => void) => void;
};

export function SellerProfileCompletionCard({ onActiveStepPress }: SellerProfileCompletionCardProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const progressPercent = Math.round((activeStepIndex / SETUP_STEPS.length) * 100);

  const advance = () => {
    setActiveStepIndex((prev) => Math.min(prev + 1, SETUP_STEPS.length - 1));
  };

  const getStatus = (index: number): StepStatus => {
    if (index < activeStepIndex) return 'completed';
    if (index === activeStepIndex) return 'active';
    return 'default';
  };

  const handleActiveStepPress = (stepId: string) => {
    if (onActiveStepPress) {
      onActiveStepPress(stepId, advance);
    } else {
      advance();
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.progressWrap}>
          <CircularProgress percent={progressPercent} />
          <Text style={styles.progressPercent}>{progressPercent}%</Text>
        </View>
        <Text style={styles.cardTitle}>
          Complete your profile and start selling on MAINish
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.stepsList}>
        <View style={styles.stepsLine} />
        {SETUP_STEPS.map((step, index) => {
          const status = getStatus(index);
          if (status === 'completed') {
            return <CompletedStep key={step.id} label={step.label} />;
          }
          if (status === 'active') {
            return (
              <TouchableOpacity key={step.id} onPress={() => handleActiveStepPress(step.id)} activeOpacity={0.8}>
                <ActiveStep label={step.label} stepNumber={index + 1} />
              </TouchableOpacity>
            );
          }
          return <DefaultStep key={step.id} label={step.label} />;
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FBC7B6',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  progressWrap: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressPercent: {
    position: 'absolute',
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 11,
    color: '#E8453C',
  },
  cardTitle: {
    flex: 1,
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 14,
    lineHeight: 19,
    color: '#101010',
  },
  divider: {
    height: 1,
    backgroundColor: '#F2F4F7',
    marginBottom: 12,
  },
  stepsList: {
    gap: 0,
    position: 'relative',
  },
  stepsLine: {
    position: 'absolute',
    left: 19,
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: '#E4E7EC',
  },
stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  stepIconWrap: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedLabelWrap: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E8453C',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },
  completedLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
    color: '#E8453C',
  },
  activeStepRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF4F1',
    borderWidth: 1,
    borderColor: '#FCDACF',
    borderRadius: 12,
    padding: 8,
  },
  activeStepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E8453C',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 2,
    paddingBottom: 2,
    paddingLeft: 8,
    paddingRight: 8,
    marginLeft: -3,
  },
  activeStepNumber: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 18,
    lineHeight: 22,
    letterSpacing: 0,
    color: '#FFFFFF',
  },
  activeLabel: {
    flex: 1,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: 0,
    color: '#101010',
  },
  activeStepArrow: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  upcomingDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#E4E7EC',
  },
  upcomingLabelWrap: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#F2F4F7',
    borderRadius: 12,
    paddingTop: 7,
    paddingBottom: 7,
    paddingLeft: 14,
    paddingRight: 14,
    justifyContent: 'center',
  },
  upcomingLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
    color: '#888888',
  },
});
