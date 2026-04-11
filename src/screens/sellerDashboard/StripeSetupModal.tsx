import React from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import FingerprintIcon from '../../../assets/icons/fingerprint.svg';

// ── Icons ─────────────────────────────────────────────────────────────────────

function CameraIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 3H15L17 6H21C21.55 6 22 6.45 22 7V19C22 19.55 21.55 20 21 20H3C2.45 20 2 19.55 2 19V7C2 6.45 2.45 6 3 6H7L9 3Z"
        stroke="#E8453C"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <Circle cx={12} cy={13} r={3} stroke="#E8453C" strokeWidth={1.5} />
    </Svg>
  );
}

function LockIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Rect x={5} y={11} width={14} height={10} rx={2} stroke="#E8453C" strokeWidth={1.5} />
      <Path
        d="M8 11V7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7V11"
        stroke="#E8453C"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </Svg>
  );
}

function ExternalLinkIcon() {
  return (
    <Svg width={14} height={14} viewBox="0 0 14 14" fill="none">
      <Path d="M6 2H2C1.45 2 1 2.45 1 3V12C1 12.55 1.45 13 2 13H11C11.55 13 12 12.55 12 12V8" stroke="#E8453C" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M9 1H13V5" stroke="#E8453C" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M13 1L6 8" stroke="#E8453C" strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}

// ── Info Items ────────────────────────────────────────────────────────────────

const INFO_ITEMS = [
  {
    id: 'photo',
    Icon: CameraIcon,
    text: "You'll take a photo of a valid photo ID, then take a selfie to make sure it's yours.",
  },
  {
    id: 'data',
    Icon: LockIcon,
    text: 'MAINish will only have access to this verification data.',
  },
  {
    id: 'biometric',
    Icon: () => <FingerprintIcon width={24} height={24} color="#E8453C" />,
    text: "Stripe uses biometric technology on your images to make sure it's you. You can delete your data at any time.",
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

type StripeSetupModalProps = {
  visible: boolean;
  onAccept: () => void;
  onDismiss: () => void;
};

export function StripeSetupModal({ visible, onAccept, onDismiss }: StripeSetupModalProps) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onDismiss}>
      <TouchableWithoutFeedback onPress={onDismiss}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <View style={styles.sheet}>
        {/* Drag handle */}
        <View style={styles.handle} />

        {/* Branding */}
        <View style={styles.brandingSection}>
          <Image source={require('../../../assets/splashLogo.png')} style={styles.logo} />
          <Text style={styles.title}>
            MAINish works with{'\n'}Stripe to verify your{'\n'}identity
          </Text>
        </View>

        {/* Info items */}
        <View style={styles.infoList}>
          {INFO_ITEMS.map((item) => (
            <View key={item.id} style={styles.infoItem}>
              <View style={styles.iconCircle}>
                <item.Icon />
              </View>
              <Text style={styles.infoText}>{item.text}</Text>
            </View>
          ))}
        </View>

        {/* CTA */}
        <TouchableOpacity style={styles.acceptButton} onPress={onAccept} activeOpacity={0.85}>
          <Text style={styles.acceptButtonText}>Accept & Continue</Text>
        </TouchableOpacity>

        {/* Privacy link */}
        <TouchableOpacity style={styles.privacyLink} activeOpacity={0.7}>
          <Text style={styles.privacyLinkText}>Stripe Privacy Policy</Text>
          <ExternalLinkIcon />
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 21,
    paddingTop: 12,
    paddingBottom: 36,
    gap: 21,
  },
  handle: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E4E7EC',
    marginBottom: 4,
  },
  brandingSection: {
    alignItems: 'center',
    gap: 7,
  },
  logo: {
    width: 69,
    height: 69,
    borderRadius: 16,
  },
  title: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 24,
    lineHeight: 30,
    color: '#1A1C1C',
    textAlign: 'center',
  },
  infoList: {
    gap: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(229,190,179,0.1)',
    borderRadius: 12,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 999,
    backgroundColor: '#FFF4F1',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  infoText: {
    flex: 1,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#1A1C1C',
  },
  acceptButton: {
    backgroundColor: '#E8453C',
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptButtonText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
  },
  privacyLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  privacyLinkText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 20,
    color: '#E8453C',
  },
});
