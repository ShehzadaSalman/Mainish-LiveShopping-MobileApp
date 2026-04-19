import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import FilterIcon from '../../../assets/icons/filter.svg';

// ─── Types ────────────────────────────────────────────────────────────────────

type FilterSection = {
  key: string;
  label: string;
  options: string[];
};

export type FilterState = Record<string, string | null>;

export const DEFAULT_FILTER_STATE: FilterState = {};

// ─── Constants ────────────────────────────────────────────────────────────────

const FILTER_SECTIONS: FilterSection[] = [
  { key: 'category',     label: 'Category',      options: ['Sneakers', 'Watches', 'Collectibles', 'Accessories', 'Electronics'] },
  { key: 'timeOfShow',   label: 'Time of Show',   options: ['Live Now', 'Today', 'This Week', 'Upcoming'] },
  { key: 'brand',        label: 'Brand',          options: ['Nike', 'Adidas', 'Casio', 'Seiko', 'Rolex'] },
  { key: 'tag',          label: 'Tag',            options: ['New', 'Sale', 'Limited', 'Exclusive'] },
  { key: 'sellerRating', label: 'Seller Rating',  options: ['5 Stars', '4+ Stars', '3+ Stars'] },
  { key: 'premierShop',  label: 'Premier Shop',   options: ['Yes', 'No'] },
  { key: 'shippedFrom',  label: 'Shipped From',   options: ['USA', 'Canada', 'UK', 'Australia'] },
  { key: 'freePickup',   label: 'Free Pickup',    options: ['Available', 'Not Available'] },
];

// ─── Component ────────────────────────────────────────────────────────────────

type FilterBottomSheetProps = {
  visible: boolean;
  filters: FilterState;
  onApply: (filters: FilterState) => void;
  onClose: () => void;
};

export function FilterBottomSheet({ visible, filters, onApply, onClose }: FilterBottomSheetProps) {
  const translateY = useRef(new Animated.Value(600)).current;
  const [draft, setDraft] = useState<FilterState>(filters);
  const [activeSection, setActiveSection] = useState(FILTER_SECTIONS[0].key);

  useEffect(() => {
    if (visible) {
      setDraft(filters);
      setActiveSection(FILTER_SECTIONS[0].key);
      translateY.setValue(600);
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(translateY, {
        toValue: 600,
        duration: 220,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const selectOption = (sectionKey: string, option: string) => {
    setDraft((prev) => ({
      ...prev,
      [sectionKey]: prev[sectionKey] === option ? null : option,
    }));
  };

  const handleClearAll = () => {
    setDraft(DEFAULT_FILTER_STATE);
  };

  const handleReset = () => {
    setDraft(DEFAULT_FILTER_STATE);
    onApply(DEFAULT_FILTER_STATE);
    onClose();
  };

  const handleApply = () => {
    onApply(draft);
    onClose();
  };

  const currentSection = FILTER_SECTIONS.find((s) => s.key === activeSection)!;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <View style={styles.modalWrapper}>
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.backdrop} />
        </TouchableWithoutFeedback>
        <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>

          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <FilterIcon width={18} height={18} />
              <Text style={styles.headerTitle}>Filter</Text>
            </View>
            <TouchableOpacity activeOpacity={0.7} onPress={handleClearAll}>
              <Text style={styles.clearAllText}>Clear All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.headerDivider} />

          {/* Body: left tabs + right options */}
          <View style={styles.body}>

            {/* Left tab list */}
            <View style={styles.tabListWrapper}>
              <ScrollView style={styles.tabList} showsVerticalScrollIndicator={false} bounces={false}>
                {FILTER_SECTIONS.map((section) => {
                  const isActive = section.key === activeSection;
                  return (
                    <TouchableOpacity
                      key={section.key}
                      style={styles.tabItem}
                      activeOpacity={0.7}
                      onPress={() => setActiveSection(section.key)}
                      accessibilityRole="tab"
                      accessibilityState={{ selected: isActive }}
                      accessibilityLabel={section.label}
                    >
                      {isActive && <View style={styles.activeIndicator} />}
                      <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                        {section.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* Vertical divider */}
            <View style={styles.verticalDivider} />

            {/* Right options */}
            <ScrollView
              style={styles.optionList}
              showsVerticalScrollIndicator={false}
              bounces={false}
              contentContainerStyle={styles.optionListContent}
            >
              {currentSection.options.map((option) => {
                const selected = draft[activeSection] === option;
                return (
                  <TouchableOpacity
                    key={option}
                    style={styles.optionRow}
                    activeOpacity={0.7}
                    onPress={() => selectOption(activeSection, option)}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: draft[activeSection] === option }}
                    accessibilityLabel={option}
                  >
                    <Text style={styles.optionLabel}>{option}</Text>
                    <View style={[styles.radio, selected && styles.radioSelected]} />
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.resetBtn} activeOpacity={0.7} onPress={handleReset}>
              <Text style={styles.resetBtnLabel}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyBtn} activeOpacity={0.8} onPress={handleApply}>
              <Text style={styles.applyBtnLabel}>Save & Apply</Text>
            </TouchableOpacity>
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
  },
  // ── Header ──
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 18,
    lineHeight: 22,
    color: '#101010',
  },
  clearAllText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    lineHeight: 18,
    color: '#E8453C',
  },
  headerDivider: {
    height: 1,
    backgroundColor: '#E4E7EC',
  },
  // ── Body ──
  body: {
    flexDirection: 'row',
    height: 420,
  },
  tabListWrapper: {
    width: 100,
    flexShrink: 0,
    paddingTop: 6,
  },
  tabList: {
    flex: 1,
  },
  tabItem: {
    position: 'relative',
    paddingVertical: 10,
    paddingLeft: 14,
    paddingRight: 6,
    justifyContent: 'center',
  },
  activeIndicator: {
    position: 'absolute',
    left: 0,
    top: 10,
    bottom: 10,
    width: 6,
    backgroundColor: '#E8453C',
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  tabLabel: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    lineHeight: 18,
    color: '#101010',
  },
  tabLabelActive: {
    fontFamily: 'WorkSans_500Medium',
    color: '#101010',
  },
  verticalDivider: {
    width: 1,
    backgroundColor: '#E4E7EC',
  },
  optionList: {
    flex: 1,
  },
  optionListContent: {
    paddingHorizontal: 16,
    paddingTop: 17,
    paddingBottom: 16,
    gap: 16,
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
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: '#E8453C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    backgroundColor: '#E8453C',
  },
  // ── Footer ──
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 32,
  },
  resetBtn: {
    width: 100,
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#E8453C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetBtnLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 15,
    lineHeight: 20,
    color: '#E8453C',
  },
  applyBtn: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#E8453C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyBtnLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 15,
    lineHeight: 20,
    color: '#FFFFFF',
  },
});
