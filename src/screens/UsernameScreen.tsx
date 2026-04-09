import { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Svg, { Path } from 'react-native-svg';
import { OnboardingHeader } from '../components/onboarding/OnboardingHeader';
import { OnboardingPrimaryButton } from '../components/onboarding/OnboardingPrimaryButton';
import { ONBOARDING_FIELD_HEIGHT } from '../components/onboarding/onboardingFieldConstants';

const SUGGESTED_USERNAMES = ['honey.bun123', 'booger_sugar', 'lil.man67'];
// Mock set of taken usernames for validation
const TAKEN_USERNAMES = new Set(['sad_sensei', 'honey.bun123_taken']);

function RedTickIcon() {
  return (
    <Svg width={10} height={8} viewBox="0 0 10 8" fill="none">
      <Path
        d="M0.75 3.58L3.58 6.41L9.25 0.75"
        stroke="#E8453C"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

type UsernameScreenProps = {
  progress?: number;
  onBack: () => void;
  onContinue: (username: string, joinAsSeller: boolean) => void;
};

export function UsernameScreen({ progress = 30, onBack, onContinue }: UsernameScreenProps) {
  const [username, setUsername] = useState('');
  const [selectedSuggestion, setSelectedSuggestion] = useState<string | null>(null);
  const [joinAsSeller, setJoinAsSeller] = useState(false);

  const isTaken = username.length > 0 && TAKEN_USERNAMES.has(username.toLowerCase());
  const canContinue = username.trim().length > 0 && !isTaken;

  const handleSuggestionPress = (suggestion: string) => {
    setUsername(suggestion);
    setSelectedSuggestion(suggestion);
  };

  const handleUsernameChange = (val: string) => {
    setUsername(val);
    // Clear pill selection if user types manually
    if (selectedSuggestion && val !== selectedSuggestion) {
      setSelectedSuggestion(null);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.screen}>
        <OnboardingHeader
          canGoBack
          onBack={onBack}
          progress={progress}
          progressLabel={`${progress}%`}
        />

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          automaticallyAdjustKeyboardInsets
        >
          <View style={styles.titleBlock}>
            <Text style={styles.title}>Select a{'\n'}username</Text>
            <Text style={styles.subtitle}>
              Your Username is how people will identify you. This can be changed later
            </Text>
          </View>

          {/* Username field */}
          <View style={styles.fieldSection}>
            <View style={styles.fieldLabelBlock}>
              <Text style={styles.fieldLabel}>Username</Text>
              <Text style={styles.fieldHelper}>This will be visible on your profile</Text>
            </View>
            <View style={[styles.inputWrap, isTaken && styles.inputWrapError]}>
              <TextInput
                style={[styles.input, isTaken && styles.inputError]}
                value={username}
                onChangeText={handleUsernameChange}
                placeholder="e.g. cool_username"
                placeholderTextColor="#ADADAD"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
            {isTaken && (
              <Text style={styles.errorText}>Username already taken!</Text>
            )}
          </View>

          {/* Suggested usernames */}
          <View style={styles.suggestedSection}>
            <Text style={styles.suggestedLabel}>Suggested</Text>
            <View style={styles.pillsRow}>
              {SUGGESTED_USERNAMES.map((suggestion) => {
                const isSelected = selectedSuggestion === suggestion;
                return (
                  <Pressable
                    key={suggestion}
                    style={[styles.pill, isSelected && styles.pillSelected]}
                    onPress={() => handleSuggestionPress(suggestion)}
                  >
                    <Text style={[styles.pillText, isSelected && styles.pillTextSelected]}>
                      {suggestion}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Pressable
            style={styles.checkboxRow}
            onPress={() => setJoinAsSeller((v) => !v)}
          >
            <View style={[styles.checkbox, joinAsSeller && styles.checkboxChecked]}>
              {joinAsSeller && <RedTickIcon />}
            </View>
            <Text style={styles.checkboxLabel}>I want to join as a seller</Text>
          </Pressable>

          <OnboardingPrimaryButton
            label="Continue"
            onPress={() => onContinue(username, joinAsSeller)}
            disabled={!canContinue}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  screen: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
  },
  titleBlock: {
    gap: 14,
  },
  title: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 44,
    lineHeight: 48,
    color: '#101010',
  },
  subtitle: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 16,
    lineHeight: 20,
    color: '#888888',
  },
  fieldSection: {
    marginTop: 36,
    gap: 8,
  },
  fieldLabelBlock: {
    gap: 2,
  },
  fieldLabel: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 16,
    color: '#343434',
  },
  fieldHelper: {
    fontFamily: 'WorkSans_400Regular',
    fontSize: 13,
    color: '#888888',
  },
  inputWrap: {
    height: ONBOARDING_FIELD_HEIGHT,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F8F8F8',
    backgroundColor: '#F8F8F8',
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  inputWrapError: {
    borderColor: '#E8453C',
    backgroundColor: '#FFF5F4',
  },
  input: {
    flex: 1,
    height: '100%',
    paddingVertical: 0,
    fontFamily: 'WorkSans_400Regular',
    fontSize: 16,
    color: '#181C23',
    ...Platform.select({ android: { textAlignVertical: 'center' as const } }),
  },
  inputError: {
    color: '#E8453C',
  },
  errorText: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 13,
    color: '#E8453C',
  },
  suggestedSection: {
    marginTop: 28,
    gap: 12,
  },
  suggestedLabel: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 16,
    color: '#343434',
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  pill: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  pillSelected: {
    backgroundColor: '#E8453C',
    borderColor: '#E8453C',
  },
  pillText: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 14,
    color: '#343434',
  },
  pillTextSelected: {
    color: '#FFFFFF',
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 16,
    gap: 16,
    backgroundColor: '#FFFFFF',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#E8453C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#FFF5F4',
  },
  checkboxLabel: {
    fontFamily: 'WorkSans_500Medium',
    fontSize: 15,
    color: '#101010',
  },
});
