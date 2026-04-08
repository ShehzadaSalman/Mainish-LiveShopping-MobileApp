import { useState } from 'react';
import {
  ActionSheetIOS,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import ArrowDownIcon from '../../../assets/icons/arrow-down.svg';
import { ONBOARDING_FIELD_HEIGHT } from './onboardingFieldConstants';

type SelectOption = {
  label: string;
  value: string;
};

type OnboardingSelectFieldProps = {
  label: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string;
  errorMessage?: string;
  onValueChange: (value: string) => void;
};

export function OnboardingSelectField({
  label,
  placeholder = 'Select an option',
  options,
  value,
  errorMessage,
  onValueChange,
}: OnboardingSelectFieldProps) {
  const [isAndroidSheetOpen, setIsAndroidSheetOpen] = useState(false);
  const selectedOption = options.find((option) => option.value === value);

  const openSelect = () => {
    if (Platform.OS === 'ios') {
      const optionLabels = options.map((option) => option.label);

      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: [...optionLabels, 'Cancel'],
          cancelButtonIndex: optionLabels.length,
        },
        (buttonIndex) => {
          if (buttonIndex < optionLabels.length) {
            onValueChange(options[buttonIndex].value);
          }
        }
      );
      return;
    }

    setIsAndroidSheetOpen(true);
  };

  const handleAndroidSelect = (nextValue: string) => {
    onValueChange(nextValue);
    setIsAndroidSheetOpen(false);
  };

  return (
    <>
      <View style={styles.field}>
        <Text style={styles.label}>{label}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${label}: ${selectedOption?.label ?? placeholder}`}
          accessibilityHint={`Opens ${label.toLowerCase()} options`}
          onPress={openSelect}
          style={[styles.inputWrap, errorMessage ? styles.inputWrapError : null]}
        >
          <Text
            style={[
              styles.valueText,
              !selectedOption && styles.placeholderText,
            ]}
          >
            {selectedOption?.label ?? placeholder}
          </Text>
          <ArrowDownIcon width={24} height={24} />
        </Pressable>
        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
      </View>

      {Platform.OS === 'android' ? (
        <Modal
          animationType="fade"
          transparent
          visible={isAndroidSheetOpen}
          onRequestClose={() => setIsAndroidSheetOpen(false)}
        >
          <Pressable
            style={styles.backdrop}
            onPress={() => setIsAndroidSheetOpen(false)}
          >
            <Pressable style={styles.sheet} onPress={() => undefined}>
              <Text style={styles.sheetTitle}>{label}</Text>
              <ScrollView showsVerticalScrollIndicator={false}>
                {options.map((option) => {
                  const isSelected = option.value === value;

                  return (
                    <Pressable
                      key={option.value}
                      accessibilityRole="button"
                      accessibilityLabel={option.label}
                      accessibilityState={{ selected: isSelected }}
                      onPress={() => handleAndroidSelect(option.value)}
                      style={[
                        styles.optionRow,
                        isSelected && styles.optionRowSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.optionLabel,
                          isSelected && styles.optionLabelSelected,
                        ]}
                      >
                        {option.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Cancel"
                onPress={() => setIsAndroidSheetOpen(false)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </Pressable>
            </Pressable>
          </Pressable>
        </Modal>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: 8,
  },
  label: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 16,
    color: '#343434',
  },
  inputWrap: {
    height: ONBOARDING_FIELD_HEIGHT,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F8F8F8',
    backgroundColor: '#F8F8F8',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  inputWrapError: {
    borderColor: '#E8453C',
    backgroundColor: '#FFF5F4',
  },
  valueText: {
    flex: 1,
    fontFamily: 'WorkSans_400Regular',
    fontSize: 16,
    color: '#181C23',
  },
  placeholderText: {
    color: '#9B9B9B',
  },
  errorText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#E8453C',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(16, 16, 16, 0.35)',
    justifyContent: 'flex-end',
    padding: 16,
  },
  sheet: {
    maxHeight: '70%',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  sheetTitle: {
    marginBottom: 12,
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 18,
    color: '#101010',
  },
  optionRow: {
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  optionRowSelected: {
    backgroundColor: '#EAF8F7',
  },
  optionLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    color: '#101010',
  },
  optionLabelSelected: {
    color: '#2EB8AB',
  },
  cancelButton: {
    marginTop: 12,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    backgroundColor: '#F4F4F5',
  },
  cancelButtonText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 16,
    color: '#101010',
  },
});
