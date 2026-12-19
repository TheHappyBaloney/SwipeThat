import { StyleSheet, Text, View } from 'react-native';

import { darkTheme } from '../theme';

type StatusPillProps = {
  label: string;
  tone?: 'accent' | 'keep' | 'delete';
};

export function StatusPill({ label, tone = 'accent' }: StatusPillProps) {
  const toneColors = {
    accent: {
      bg: darkTheme.colors.accentSubtle,
      dot: darkTheme.colors.accent,
      text: darkTheme.colors.accent,
    },
    keep: {
      bg: darkTheme.colors.keepSubtle,
      dot: darkTheme.colors.keep,
      text: darkTheme.colors.keep,
    },
    delete: {
      bg: darkTheme.colors.deleteSubtle,
      dot: darkTheme.colors.delete,
      text: darkTheme.colors.delete,
    },
  }[tone];

  return (
    <View style={[styles.pill, { backgroundColor: toneColors.bg }]}>
      <View style={[styles.dot, { backgroundColor: toneColors.dot }]} />
      <Text style={[styles.label, { color: toneColors.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: darkTheme.spacing.md,
    paddingVertical: darkTheme.spacing.sm - 2,
    borderRadius: darkTheme.radius.pill,
    gap: darkTheme.spacing.sm,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: darkTheme.radius.pill,
  },
  label: {
    ...darkTheme.typography.label,
  },
});
