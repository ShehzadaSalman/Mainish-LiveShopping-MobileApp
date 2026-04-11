import { StyleSheet } from 'react-native';

export const sharedStyles = StyleSheet.create({
  section: {
    gap: 14,
  },
  sectionTitle: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 20,
    lineHeight: 22,
    color: '#101010',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionLink: {
    fontFamily: 'WorkSans_600SemiBold',
    fontSize: 14,
    lineHeight: 18,
    color: '#E8453C',
  },
});
