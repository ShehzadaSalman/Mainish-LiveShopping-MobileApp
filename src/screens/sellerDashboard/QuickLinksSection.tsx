import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SvgProps } from 'react-native-svg';

import VideoCameraIcon from '../../../assets/icons/video-camera.svg';
import AddCircleIcon from '../../../assets/icons/add-circle.svg';
import MediaVideoPlusIcon from '../../../assets/icons/media-video-plus.svg';
import UserIcon from '../../../assets/icons/user.svg';
import { sharedStyles } from './sharedStyles';

const ROW_1: { id: string; label: string; Icon: React.ComponentType<SvgProps> }[] = [
  { id: 'live', label: 'Go Live', Icon: VideoCameraIcon },
  { id: 'product', label: 'Add Product', Icon: AddCircleIcon },
];

const ROW_2: { id: string; label: string; Icon: React.ComponentType<SvgProps> }[] = [
  { id: 'video', label: 'Create Video', Icon: MediaVideoPlusIcon },
  { id: 'hosts', label: 'Invite Hosts', Icon: UserIcon },
];

function QuickLinkCard({ label, Icon }: { label: string; Icon: React.ComponentType<SvgProps> }) {
  return (
    <TouchableOpacity style={styles.quickLinkCard}>
      <View style={styles.quickLinkIconWrap}>
        <Icon width={20} height={20} />
      </View>
      <Text style={styles.quickLinkLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

export function QuickLinksSection() {
  return (
    <View style={sharedStyles.section}>
      <Text style={sharedStyles.sectionTitle}>Quick Links</Text>
      <View style={styles.quickLinksGrid}>
        <View style={styles.quickLinksRow}>
          {ROW_1.map((item) => <QuickLinkCard key={item.id} label={item.label} Icon={item.Icon} />)}
        </View>
        <View style={styles.quickLinksRow}>
          {ROW_2.map((item) => <QuickLinkCard key={item.id} label={item.label} Icon={item.Icon} />)}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  quickLinksGrid: {
    gap: 7,
  },
  quickLinksRow: {
    flexDirection: 'row',
    gap: 7,
  },
  quickLinkCard: {
    flex: 1,
    backgroundColor: '#FCFCFD',
    borderWidth: 1,
    borderColor: '#F2F4F7',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    gap: 14,
  },
  quickLinkIconWrap: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4E7EC',
    borderRadius: 10,
    padding: 9,
  },
  quickLinkLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 16,
    color: '#101010',
    textAlign: 'center',
  },
});
