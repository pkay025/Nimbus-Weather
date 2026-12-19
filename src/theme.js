import { StyleSheet } from 'react-native';

export const colors = {
  text: '#ffffff',
  textMuted: 'rgba(255,255,255,0.72)',
  textFaint: 'rgba(255,255,255,0.5)',
  card: 'rgba(255,255,255,0.14)',
  cardBorder: 'rgba(255,255,255,0.22)',
  input: 'rgba(0,0,0,0.22)',
  danger: '#fca5a5',
  accent: '#facc15',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };

export const shared = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.cardBorder,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: spacing.md,
  },
});
