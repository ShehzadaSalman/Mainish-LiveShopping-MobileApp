import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SvgProps } from 'react-native-svg';

type Pill = {
  id: string;
  label: string;
  Icon: React.ComponentType<SvgProps>;
};

type Props = {
  pills: Pill[];
  activeId: string;
  onSelect: (id: string) => void;
};

export function CategoryPillsBar({ pills, activeId, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.pillsScroll}
      contentContainerStyle={styles.pillsContent}
    >
      {pills.map((pill) => {
        const isActive = pill.id === activeId;
        const iconColor = isActive ? '#E8453C' : '#000000';
        return (
          <TouchableOpacity
            key={pill.id}
            onPress={() => onSelect(pill.id)}
            style={styles.pill}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={pill.label}
          >
            <pill.Icon width={18} height={18} color={iconColor} />
            <Text style={[styles.pillLabel, isActive && styles.pillLabelActive]}>
              {pill.label}
            </Text>
            {isActive && <View style={styles.pillUnderline} />}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pillsScroll: {
    flexGrow: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F4F7',
  },
  pillsContent: {
    paddingHorizontal: 16,
    gap: 4,
  },
  pill: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  pillLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 12,
    lineHeight: 14,
    color: '#000000',
  },
  pillLabelActive: {
    color: '#E8453C',
  },
  pillUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#E8453C',
    borderRadius: 2,
  },
});
