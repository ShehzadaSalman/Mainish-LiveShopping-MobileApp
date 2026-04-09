import type { ReactNode } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

import { ONBOARDING_FIELD_HEIGHT } from './onboardingFieldConstants';

type OnboardingTextFieldProps = {
  label: string;
  helperText?: string;
  trailingContent?: ReactNode;
  errorMessage?: string;
  inputProps?: TextInputProps;
};

export function OnboardingTextField({
  label,
  helperText,
  trailingContent,
  errorMessage,
  inputProps,
}: OnboardingTextFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {helperText ? <Text style={styles.helperText}>{helperText}</Text> : null}
      <View style={[styles.inputWrap, errorMessage ? styles.inputWrapError : null]}>
        <TextInput style={styles.input} {...inputProps} />
        {trailingContent}
      </View>
      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
    </View>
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
    borderColor: '#F2F4F7',
    backgroundColor: '#F8F8F8',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  inputWrapError: {
    borderColor: '#E8453C',
    backgroundColor: '#FFF5F4',
  },
  input: {
    flex: 1,
    height: '100%',
    paddingVertical: 0,
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#181C23',
    ...Platform.select({
      android: {
        textAlignVertical: 'center',
      },
    }),
  },
  helperText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 14,
    lineHeight: 18,
    color: '#888888',
  },
  errorText: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#E8453C',
  },
});
