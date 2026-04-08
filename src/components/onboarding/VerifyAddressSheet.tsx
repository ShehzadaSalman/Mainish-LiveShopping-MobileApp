import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import HomeIcon from '../../../assets/icons/home-icon.svg';
import { OnboardingPrimaryButton } from './OnboardingPrimaryButton';

type VerifyAddressSheetProps = {
  visible: boolean;
  yourAddressLines: [string, string];
  suggestedAddressLines: [string, string];
  onClose: () => void;
  onKeepAddress: () => void;
  onUseSuggestedAddress: () => void;
};

type AddressCardProps = {
  title: string;
  lines: [string, string];
  actionLabel?: string;
  onActionPress?: () => void;
};

function AddressCard({
  title,
  lines,
  actionLabel,
  onActionPress,
}: AddressCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.cardIconWrap}>
        <HomeIcon width={22} height={21} />
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardLine}>{lines[0]}</Text>
        <Text style={styles.cardLine}>{lines[1]}</Text>
      </View>
      {actionLabel && onActionPress ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          onPress={onActionPress}
          hitSlop={8}
          style={styles.inlineAction}
        >
          <Text style={styles.inlineActionText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function VerifyAddressSheet({
  visible,
  yourAddressLines,
  suggestedAddressLines,
  onClose,
  onKeepAddress,
  onUseSuggestedAddress,
}: VerifyAddressSheetProps) {
  return (
    <Modal
      animationType="slide"
      transparent
      presentationStyle="overFullScreen"
      statusBarTranslucent={Platform.OS === 'android'}
      visible={visible}
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => undefined}>
          <View style={styles.handle} />
          <Text style={styles.title}>Verify Address</Text>

          <AddressCard title="Your Address" lines={yourAddressLines} />

          <Text style={styles.orLabel}>OR</Text>

          <AddressCard
            title="Suggested Address"
            lines={suggestedAddressLines}
            actionLabel="Use This"
            onActionPress={onUseSuggestedAddress}
          />

          <View style={styles.buttonRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Edit address"
              onPress={onClose}
              style={styles.editButton}
            >
              <Text style={styles.editButtonText}>Edit</Text>
            </Pressable>

            <View style={styles.primaryButtonWrap}>
              <OnboardingPrimaryButton
                label="Keep My Address"
                onPress={onKeepAddress}
              />
            </View>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(16, 16, 16, 0.32)',
  },
  sheet: {
    height: 388,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: Platform.OS === 'ios' ? 20 : 16,
    shadowColor: '#000000',
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: -6 },
    elevation: 14,
  },
  handle: {
    alignSelf: 'center',
    width: 46,
    height: 5,
    borderRadius: 999,
    backgroundColor: '#D9D9D9',
  },
  title: {
    marginTop: 22,
    marginBottom:12,
    textAlign: 'center',
    fontFamily: 'WorkSans_500Medium',
    fontSize: 24,
    lineHeight: 26,
    color: '#101010',
  },
  card: {
    marginTop: 8,
    minHeight: 80,
    borderRadius: 14,
    backgroundColor: '#FFF4f1',
    paddingHorizontal: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  cardIconWrap: {
    marginTop: 1,
  },
  cardContent: {
    flex: 1,
    marginLeft: 10,
    marginRight: 12,
  },
  cardTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 18,
    color: '#101010',
  },
  cardLine: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#888888',
  },
  inlineAction: {
    alignSelf: 'center',
  },
  inlineActionText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#E8453C',
  },
  orLabel: {
    marginTop: 8,
    textAlign: 'center',
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 18,
    lineHeight: 22,
    color: '#101010',
  },
  buttonRow: {
    marginTop: 28,
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8453C',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  editButtonText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 17,
    color: '#E8453C',
  },
  primaryButtonWrap: {
    flex: 1,
  },
});
