import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import SortDownIcon from '../../../assets/icons/sort-down.svg';

// ─── Types ────────────────────────────────────────────────────────────────────

export type SortOption =
  | 'Recommended'
  | 'Viewers: High to Low'
  | 'Viewers: Low to High'
  | 'Lowest Price'
  | 'Highest Price'
  | 'Newly Added';

export const SHOWS_SORT_OPTIONS: SortOption[] = ['Recommended', 'Viewers: High to Low', 'Viewers: Low to High'];
export const PRODUCTS_SORT_OPTIONS: SortOption[] = ['Recommended', 'Lowest Price', 'Highest Price', 'Newly Added'];

// ─── Component ────────────────────────────────────────────────────────────────

type SortBottomSheetProps = {
  visible: boolean;
  options: SortOption[];
  selected: SortOption;
  onSelect: (option: SortOption) => void;
  onClose: () => void;
};

export function SortBottomSheet({ visible, options, selected, onSelect, onClose }: SortBottomSheetProps) {
  const translateY = useRef(new Animated.Value(400)).current;

  useEffect(() => {
    if (visible) {
      translateY.setValue(400);
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(translateY, {
        toValue: 400,
        duration: 220,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <View style={styles.modalWrapper}>
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.backdrop} />
        </TouchableWithoutFeedback>
        <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
          {/* Handle */}
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.header}>
            <SortDownIcon width={20} height={20} />
            <Text style={styles.headerTitle}>Sort</Text>
          </View>

          <View style={styles.divider} />

          {/* Options */}
          <View style={styles.optionsContainer}>
            <Text style={styles.sectionLabel}>Sort By</Text>
            {options.map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.optionRow}
                activeOpacity={0.7}
                onPress={() => { onSelect(option); onClose(); }}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected === option }}
                accessibilityLabel={option}
              >
                <Text style={styles.optionLabel}>{option}</Text>
                <View style={[styles.radio, selected === option && styles.radioSelected]}>
                  {selected === option && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  modalWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    paddingBottom: 40,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D0D5DD',
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingBottom: 16,
  },
  headerTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 18,
    lineHeight: 22,
    color: '#101010',
  },
  divider: {
    height: 1,
    backgroundColor: '#F2F4F7',
  },
  optionsContainer: {
    paddingHorizontal: 24,
    paddingTop: 20,
    gap: 10,
  },
  sectionLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 18,
    lineHeight: 22,
    color: '#101010',
    marginBottom: 10,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionLabel: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    lineHeight: 18,
    color: '#101010',
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#D0D5DD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: '#E8453C',
    backgroundColor: '#E8453C',
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
  },
});
